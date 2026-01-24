import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../../models/users/User.js";
import Course from "../../models/courses/Course.js";
import mongoose from "mongoose";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";
const SALT_ROUNDS = 10;

/**
 * @desc    User Login
 * @route   POST /api/certificate/login
 */
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const isMatch = await bcrypt.compare(password, user.encrypted_password);
        console.log("Password match:", isMatch);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * @desc    Get all users
 * @route   GET /api/certificate/users
 */
export const getAllUsers = async (req, res) => {
    try {
        // const users = await User.find().select("-encrypted_password");
        const users = await User.aggregate([
            {
                $addFields: {
                    _idStr: { $toString: "$_id" }, // ObjectId → string
                    sortCreatedDate: {
                        $ifNull: ["$createdAt", "$created_date"]
                    }
                }
            },
            {
                $lookup: {
                    from: "courses",
                    localField: "_idStr",
                    foreignField: "user_id",
                    as: "courses"
                }
            },
            {
                $sort: { sortCreatedDate: -1 } // latest first
            },
            {
                $project: {
                    _idStr: 0,
                    sortCreatedDate: 0
                }
            }
        ]);

        res.status(200).json(users);
    } catch (error) {
        console.error("Get users error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * @desc    Get user by ID
 * @route   GET /api/certificate/user/:id
 */
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid user ID' });
        }

        const user = await User.aggregate([
            {
                $match: { _id: new mongoose.Types.ObjectId(id) }
            },
            {
                $lookup: {
                    from: 'courses',
                    localField: '_id',
                    foreignField: 'user_id',
                    as: 'courses'
                }
            },
            {
                $project: {
                    encrypted_password: 0
                }
            }
        ]);
        if (!user.length) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user[0]);
    } catch (error) {
        console.error("Get user error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * @desc    Create new user (Register)
 * @route   POST /api/certificate/user/create
 */
export const createUser = async (req, res) => {
    console.log("Create user request body:", req.body);
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const user = await User.create({
            username,
            email,
            encrypted_password: hashedPassword,
        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Create user error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * @desc    Update user
 * @route   PUT /api/certificate/user/:id
 */
export const updateUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const updateData = {};
        if (username) updateData.username = username;
        if (email) updateData.email = email;
        if (password) {
            updateData.encrypted_password = await bcrypt.hash(password, SALT_ROUNDS);
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).select("-encrypted_password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User updated successfully",
            user,
        });
    } catch (error) {
        console.error("Update user error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * @desc    Delete user
 * @route   DELETE /api/certificate/user/:id
 */

export async function deleteUser(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid user ID' });
        }

        // 1️⃣ Delete child courses first
        await Course.deleteMany({ user_id: id });

        // 2️⃣ Delete user
        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'User and related courses deleted successfully'
        });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
