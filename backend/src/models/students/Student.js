// models/Student.js
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
    {
        code: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        township_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Township',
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
            default: 'incomplete'
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model('Student', studentSchema);
export default Student;