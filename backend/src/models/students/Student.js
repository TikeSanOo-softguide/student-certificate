import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true
        },
        name: {
            type: String,
            required: true
        },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        course_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true
        },
        status: {
            type: String,
            enum: ['complete', 'incomplete'],
            default: 'complete'
        }
    },
    {
        timestamps: true // createdAt, updatedAt
    }
);
const Student = mongoose.model('Student', studentSchema);
export default Student;