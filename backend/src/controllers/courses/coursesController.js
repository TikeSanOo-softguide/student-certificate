import Course from '../../models/courses/Course.js';

// Create a new course
export async function createCourse(req, res) {
    try {
        console.log('Request Body:', req.body);
        const { name, title, description, user_id } = req.body;
        const course = await Course.create({ name, title, description, user_id });
        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: 'Error creating course', error: error.message });
    }
}

// Update course by ID
export async function updateCourse(req, res) {
    try {
        const { id } = req.params;
        const { name, title, description } = req.body;

        const course = await Course.findByIdAndUpdate(
            id,
            { name, title, description },
            { new: true }
        );

        if (!course) return res.status(404).json({ message: 'Course not found' });

        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Error updating course', error: error.message });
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

            // 2️⃣ Lookup users (course creator)
            {
                $lookup: {
                    from: "users",
                    let: { userId: "$user_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", { $toObjectId: "$$userId" }] } } }
                    ],
                    as: "user"
                }
            },
            { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },

            // 3️⃣ Sort by student count descending
            { $sort: { studentCount: -1 } },

            // 4️⃣ Project only needed fields
            {
                $project: {
                    name: 1,
                    description: 1,
                    title: 1,
                    studentCount: 1,
                    "user.username": 1,
                    "user.email": 1,
                    created_at: { $ifNull: ["$createdAt", "$created_at"] },
                    updated_at: { $ifNull: ["$updatedAt", "$updated_at"] }
                }
            }
        ]);

        res.json(courses);

    } catch (error) {
        res.status(500).json({ message: 'Error fetching courses', error: error.message });
    }
}

// Get course by ID
export async function getCourseById(req, res) {
    try {
        const { id } = req.params;
        const course = await Course.findById(id).populate('user_id', 'name email');

        if (!course) return res.status(404).json({ message: 'Course not found' });

        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching course', error: error.message });
    }
}

// Delete course by ID
export async function deleteCourse(req, res) {
    try {
        const { id } = req.params;
        const course = await Course.findByIdAndDelete(id);

        if (!course) return res.status(404).json({ message: 'Course not found' });

        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting course', error: error.message });
    }
}
