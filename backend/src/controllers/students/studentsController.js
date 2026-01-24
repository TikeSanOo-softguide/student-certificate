import Student from '../../models/students/Student.js';

export async function createStudent(req, res) {
    try {
        console.log('Request Body:', req.body);
        const { code, name, course_id, user_id, status } = req.body;

        const student = await Student.create({
            code,
            name,
            course_id,
            status,
            user_id,
            // user_id: req.user.id // from auth
        });

        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error creating student', error: error.message });
    }
}
export async function getStudents(req, res) {

    try {
        const students = await Student.find()
            .populate('course_id', 'name title description')
            .populate('user_id', 'username email');

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching students', error: error.message });
    }
}
export async function getStudentById(req, res) {
    try {
        const student = await Student.findById(req.params.id)
            .populate('course_id', 'name title')
            .populate('user_id', 'name email');

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching student', error: error.message });
    }
}
export async function updateStudent(req, res) {
    try {
        const { name, status, course_id } = req.body;

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, status, course_id },
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error updating student', error: error.message });
    }
}
export async function deleteStudent(req, res) {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting student', error: error.message });
    }
}
