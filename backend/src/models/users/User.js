// models/User.js
import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
    {
        // id: {
        //     type: Number,
        //     required: true,
        //     unique: true,
        // },
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        encrypted_password: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true, // automatically adds createdAt and updatedAt
    }
);
const User = mongoose.model('User', userSchema);

export default User;