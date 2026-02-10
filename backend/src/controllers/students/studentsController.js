import Student from '../../models/students/Student.js';
import mongoose from 'mongoose';

export async function createStudent(req, res) {
    try {
        const { code, name, course_id, township_id, status } = req.body;

        // Validation စစ်ဆေးခြင်း
        if (!code || !name || !course_id || !township_id) {
            return res.status(400).json({
                message: 'ကျောင်းသားကုဒ်၊ အမည်၊ သင်တန်းနှင့် မြို့နယ် လိုအပ်ပါသည်။'
            });
        }
        // ObjectId validation
        if (!mongoose.Types.ObjectId.isValid(course_id) ||
            !mongoose.Types.ObjectId.isValid(township_id)) {
            return res.status(400).json({
                message: 'သင်တန်း သို့မဟုတ် မြို့နယ် ID မှားနေပါသည်။'
            });
        }
        const student = await Student.create({
            code: code.trim(),
            name: name.trim(),
            course_id,
            township_id,
            status: status || 'incomplete'
        });
        console.log(student, "heeheheheh")

        res.status(201).json({
            message: 'ကျောင်းသားအောင်မြင်စွာမှတ်ပုံတင်ပြီးပါပြီ။',
            student: {
                id: student._id,
                code: student.code,
                name: student.name,
                status: student.status
            }
        });
    } catch (error) {
        // Duplicate code error
        if (error.code === 11000) {
            return res.status(409).json({
                message: `ကျောင်းသားကုဒ် "${req.body.code}" ရှိပြီးသားဖြစ်ပါသည်။`
            });
        }
        // Validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'အချက်အလက်များမှားယွင်းနေပါသည်။'
            });
        }
        res.status(500).json({
            message: 'ဆာဗာအမှား',
            error: error.message
        });
    }
}

export async function getStudents(req, res) {
    try {
        const students = await Student.aggregate([
            {
                $addFields: {
                    sortDate: {
                        $ifNull: ["$created_at", "$createdAt"],
                    },
                },
            },
            {
                $sort: { sortDate: -1 }, // latest first
            },
        ]);

        // populate manually after aggregation
        await Student.populate(students, [
            { path: "course_id", select: "name description" },
            { path: "township_id", select: "name branch teacher" }, // changed user_id to township_id
        ]);

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: "ဆာဗာအမှား",
            error: error.message,
        });
    }
}

export async function getStudentById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ကျောင်းသား ID မှားနေပါသည်။'
            });
        }

        const student = await Student.findById(id)
            .populate('course_id', 'name description')
            .populate('township_id', 'name branch teacher'); // changed user_id to township_id

        if (!student) {
            return res.status(404).json({
                message: 'ကျောင်းသားမတွေ့ပါ။'
            });
        }

        res.status(200).json({
            message: 'ကျောင်းသားအချက်အလက်ရယူခြင်း အောင်မြင်ပါသည်။',
            student
        });
    } catch (error) {
        console.error('Get student by ID error:', error);
        res.status(500).json({
            message: 'ဆာဗာအမှား',
            error: error.message
        });
    }
}

export async function updateStudent(req, res) {
    try {
        const { id } = req.params;
        const { name, status, course_id, township_id, code } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ကျောင်းသား ID မှားနေပါသည်။'
            });
        }

        const updateData = {};
        if (name) updateData.name = name.trim();
        if (status) updateData.status = status;
        if (code) {
            // Check if new code already exists for another student
            const existingStudent = await Student.findOne({
                code: code.trim(),
                _id: { $ne: id }
            });
            if (existingStudent) {
                return res.status(409).json({
                    message: `ကျောင်းသားကုဒ် "${code}" ရှိပြီးသားဖြစ်ပါသည်။`
                });
            }
            updateData.code = code.trim();
        }
        if (course_id) {
            if (!mongoose.Types.ObjectId.isValid(course_id)) {
                return res.status(400).json({
                    message: 'သင်တန်း ID မှားနေပါသည်။'
                });
            }
            updateData.course_id = course_id;
        }
        if (township_id) {
            if (!mongoose.Types.ObjectId.isValid(township_id)) {
                return res.status(400).json({
                    message: 'မြို့နယ် ID မှားနေပါသည်။'
                });
            }
            updateData.township_id = township_id;
        }

        updateData.updatedAt = new Date();
        updateData.updated_at = new Date();

        const student = await Student.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        ).populate('course_id', 'name description')
            .populate('township_id', 'name branch teacher');

        if (!student) {
            return res.status(404).json({
                message: 'ကျောင်းသားမတွေ့ပါ။'
            });
        }

        res.status(200).json({
            message: 'ကျောင်းသားအချက်အလက် အောင်မြင်စွာ အပ်ဒိတ်လုပ်ပြီးပါပြီ။',
            student
        });
    } catch (error) {
        // Duplicate code error (in case race condition)
        if (error.code === 11000) {
            return res.status(409).json({
                message: `ကျောင်းသားကုဒ် "${req.body.code}" ရှိပြီးသားဖြစ်ပါသည်။`
            });
        }
        res.status(500).json({
            message: 'ဆာဗာအမှား',
            error: error.message
        });
    }
}

export async function deleteStudents(req, res) {
    try {
        const { ids } = req.body;

        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                message: "ဖျက်ရန်ကျောင်းသား ID များ မရှိပါ။"
            });
        }

        // Validate all IDs
        const invalidIds = ids.filter(id => !mongoose.Types.ObjectId.isValid(id));
        if (invalidIds.length > 0) {
            return res.status(400).json({
                message: "ကျောင်းသား ID အချို့မှားနေပါသည်။",
                invalidIds
            });
        }

        const result = await Student.deleteMany({
            _id: { $in: ids }
        });

        res.status(200).json({
            message: "ကျောင်းသားများအောင်မြင်စွာဖျက်ပြီးပါပြီ။",
            deletedCount: result.deletedCount
        });

    } catch (error) {
        console.error("Delete students error:", error);
        res.status(500).json({
            message: "ဆာဗာအမှား",
            error: error.message
        });
    }
}