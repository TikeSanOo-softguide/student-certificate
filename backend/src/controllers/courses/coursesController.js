import Course from '../../models/courses/Course.js';
import mongoose from 'mongoose';

// Create a new course
export async function createCourse(req, res) {
    try {
        const { name, description, township_id } = req.body;

        if (!name || !township_id) {
            return res.status(400).json({ message: 'သင်တန်းအမည်နှင့် မြို့နယ် ID လိုအပ်ပါသည်' });
        }

        if (!mongoose.Types.ObjectId.isValid(township_id)) {
            return res.status(400).json({ message: 'မြို့နယ် ID မှားနေသည်' });
        }

        const course = await Course.create({ name, description, township_id });

        res.status(201).json({
            message: 'သင်တန်းကို အောင်မြင်စွာ ဖန်တီးပြီးပါပြီ',
            course: {
                id: course._id,
                name: course.name,
                description: course.description,
                township_id: course.township_id
            }
        });
    } catch (error) {
        console.log(error.name)
        if (error.name === 'ValidationError') {
            const myanmarMessage = error.errors?.name?.message || 'ဒေတာထပ်နေပါသည်။';
            return res.status(409).json({ message: myanmarMessage });
        }
        res.status(500).json({ message: 'ဆာဗာအမှား' });
    }
}

// Update course by ID
export async function updateCourse(req, res) {
    try {
        const { id } = req.params;
        const { name, township_id, description } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'သင်တန်း ID မှားနေသည်' });
        }

        const updateData = {};

        if (name) updateData.name = name;

        if (township_id) {
            if (!mongoose.Types.ObjectId.isValid(township_id)) {
                return res.status(400).json({ message: 'မြို့နယ် ID မှားနေသည်' });
            }
            updateData.township_id = township_id;
        }

        if (description !== undefined)
            updateData.description = description;

        const course = await Course.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true,
                context: 'query'
            }
        );

        if (!course) {
            return res.status(404).json({ message: 'သင်တန်းမတွေ့ပါ' });
        }

        res.json({
            message: 'သင်တန်းကို အောင်မြင်စွာ အပ်ဒိတ်လုပ်ပြီးပါပြီ',
            course
        });
    } catch (error) {
        console.log(error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'ဒီသင်တန်းနာမည်က ရှိပြီးသားပါ'
            });
        }

        if (error.name === 'ValidationError') {
            const myanmarMessage =
                error.errors?.name?.message || 'ဒေတာထပ်နေပါသည်။';
            return res.status(409).json({ message: myanmarMessage });
        }

        res.status(500).json({ message: 'ဆာဗာအမှား' });
    }
}


// Get all courses
export async function getCourses(req, res) {
    try {
        const courses = await Course.aggregate([
            // 1️⃣ Lookup students
            {
                $lookup: {
                    from: "students",
                    let: { courseId: "$_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$course_id", { $toString: "$$courseId" }] } } }
                    ],
                    as: "students"
                }
            },
            { $addFields: { studentCount: { $size: "$students" } } },

            // 2️⃣ Lookup township
            {
                $lookup: {
                    from: "townships",
                    let: { townshipId: "$township_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", { $toObjectId: "$$townshipId" }] } } }
                    ],
                    as: "township"
                }
            },
            { $unwind: { path: "$township", preserveNullAndEmptyArrays: true } },

            // 3️⃣ Sort by student count descending
            { $sort: { studentCount: -1 } },

            // 4️⃣ Project only needed fields
            {
                $project: {
                    name: 1,
                    description: 1,
                    studentCount: 1,
                    "township._id": 1,
                    "township.name": 1,
                    "township.branch": 1,
                    "township.teacher": 1,
                    created_at: { $ifNull: ["$createdAt", "$created_at"] },
                    updated_at: { $ifNull: ["$updatedAt", "$updated_at"] }
                }
            }
        ]);

        res.status(200).json(courses);

    } catch (error) {
        console.error('Get courses error:', error);
        res.status(500).json({ message: 'ဆာဗာအမှား', error: error.message });
    }
}

// Get course by ID
export async function getCourseById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'သင်တန်း ID မှားနေသည်' });
        }

        const course = await Course.aggregate([
            { $match: { _id: new mongoose.Types.ObjectId(id) } },
            {
                $lookup: {
                    from: "students",
                    let: { courseId: "$_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$course_id", { $toString: "$$courseId" }] } } }
                    ],
                    as: "students"
                }
            },
            {
                $lookup: {
                    from: "townships",
                    localField: "township_id",
                    foreignField: "_id",
                    as: "township"
                }
            },
            { $unwind: { path: "$township", preserveNullAndEmptyArrays: true } }
        ]);

        if (!course.length) {
            return res.status(404).json({ message: 'သင်တန်းမတွေ့ပါ' });
        }

        res.json({
            message: 'သင်တန်းအချက်အလက်ရယူခြင်း အောင်မြင်ပါသည်',
            course: course[0]
        });
    } catch (error) {
        console.error('Get course by ID error:', error);
        res.status(500).json({ message: 'ဆာဗာအမှား', error: error.message });
    }
}

// Delete course by ID
export async function deleteCourse(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'သင်တန်း ID မှားနေသည်' });
        }

        const course = await Course.findByIdAndDelete(id);

        if (!course) {
            return res.status(404).json({ message: 'သင်တန်းမတွေ့ပါ' });
        }

        res.json({
            message: 'သင်တန်းကို အောင်မြင်စွာ ဖျက်ပြီးပါပြီ'
        });
    } catch (error) {
        console.error('Delete course error:', error);
        res.status(500).json({ message: 'ဆာဗာအမှား', error: error.message });
    }
}