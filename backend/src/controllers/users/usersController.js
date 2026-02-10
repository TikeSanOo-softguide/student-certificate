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
export async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "အီးမေးလ်နဲ့ စကားဝှက် အရင်းအချက်လိုအပ်သည်" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "အီးမေးလ် သို့မဟုတ် စကားဝှက်မှားနေသည်" });
        }
        const isMatch = await bcrypt.compare(password, user.encrypted_password);
        if (!isMatch) {
            return res.status(401).json({ message: "အီးမေးလ် သို့မဟုတ် စကားဝှက်မှားနေသည်" });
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
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Get all users
 * @route   GET /api/certificate/users
 */
export async function getAllUsers(req, res) {
    try {
        const users = await User.aggregate([
            {
                $addFields: {
                    sortCreatedDate: { $ifNull: ["$createdAt", "$created_date"] }
                }
            },
            { $sort: { sortCreatedDate: -1 } },
            { $project: { sortCreatedDate: 0 } }
        ]);

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Get user by ID
 * @route   GET /api/certificate/user/:id
 */
export async function getUserById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'အသုံးပြုသူ ID မှားနေသည်' });
        }

        const user = await User.aggregate([
            { $match: { _id: new mongoose.Types.ObjectId(id) } },
            { $lookup: { from: 'courses', localField: '_id', foreignField: 'user_id', as: 'courses' } },
            { $project: { encrypted_password: 0 } }
        ]);
        if (!user.length) {
            return res.status(404).json({ message: 'အသုံးပြုသူမတွေ့ပါ' });
        }

        res.status(200).json(user[0]);
    } catch (error) {
        console.error("Get user error:", error);
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Create new user (Register)
 * @route   POST /api/certificate/user/create
 */
export async function createUser(req, res) {
    try {
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "အသုံးပြုပြီးသား အီးမေးလ်ဖြစ်နေပါသည်" });
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const user = await User.create({ username, email, encrypted_password: hashedPassword });

        res.status(201).json({
            message: "အသုံးပြုသူကို အောင်မြင်စွာ ဖန်တီးပြီးပါပြီ",
            user: { id: user._id, username: user.username, email: user.email },
        });
    } catch (error) {
        console.error("Create user error:", error);
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Update user
 * @route   PUT /api/certificate/user/:id
 */
export async function updateUser(req, res) {
    try {
        const { username, email, password } = req.body;

        const updateData = {};
        if (username) updateData.username = username;
        if (email) updateData.email = email;
        if (password) {
            updateData.encrypted_password = await bcrypt.hash(password, SALT_ROUNDS);
        }

        const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select("-encrypted_password");

        if (!user) {
            return res.status(404).json({ message: "အသုံးပြုသူမတွေ့ပါ" });
        }

        res.status(200).json({ message: "အသုံးပြုသူကို အောင်မြင်စွာ အပ်ဒိတ်လုပ်ပြီးပါပြီ", user });
    } catch (error) {
        console.error("Update user error:", error);
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Delete user
 * @route   DELETE /api/certificate/user/:id
 */
export async function deleteUser(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'အသုံးပြုသူ ID မှားနေသည်' });
        }

        await Course.deleteMany({ user_id: id }); // child courses ဖျက်
        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ message: 'အသုံးပြုသူမတွေ့ပါ' });
        }

        res.status(200).json({ message: 'အသုံးပြုသူနှင့် သက်ဆိုင်ရာသင်တန်းများကို အောင်မြင်စွာ ဖျက်ပြီးပါပြီ' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ message: 'ဆာဗာအမှား' });
    }
}