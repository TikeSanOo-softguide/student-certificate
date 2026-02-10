import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Township from "../../models/townships/Township.js"; // Changed to Township model
import Course from "../../models/courses/Course.js";
import mongoose from "mongoose";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";
const SALT_ROUNDS = 10;

/**
 * @desc    Get all townships
 * @route   GET /api/certificate/townships
 */
export async function getAllTownships(req, res) {
    try {
        const townships = await Township.aggregate([
            {
                $addFields: {
                    sortCreatedDate: { $ifNull: ["$createdAt", "$created_date"] }
                }
            },
            {
                $lookup: {
                    from: "courses",
                    localField: "_id",
                    foreignField: "township_id", // Changed from user_id to township_id
                    as: "courses"
                }
            },
            { $sort: { sortCreatedDate: -1 } },
            { $project: { sortCreatedDate: 0 } }
        ]);

        res.status(200).json(townships);
    } catch (error) {
        console.error("Get townships error:", error);
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Get township by ID
 * @route   GET /api/certificate/township/:id
 */
export async function getTownshipById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'မြို့နယ် ID မှားနေသည်' });
        }

        const township = await Township.aggregate([
            { $match: { _id: new mongoose.Types.ObjectId(id) } },
            { $lookup: { from: 'courses', localField: '_id', foreignField: 'township_id', as: 'courses' } }
        ]);

        if (!township.length) {
            return res.status(404).json({ message: 'မြို့နယ်မတွေ့ပါ' });
        }

        res.status(200).json(township[0]);
    } catch (error) {
        console.error("Get township error:", error);
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

/**
 * @desc    Create new township
 * @route   POST /api/certificate/township/create
 */
// In your createTownship controller
export async function createTownship(req, res) {
    try {
        const { name, branch, teacher } = req.body;
        const newTownship = await Township.create({
            name: name.toLowerCase().trim(),
            branch: branch ? branch.toLowerCase().trim() : '',
            teacher: teacher ? teacher.toLowerCase().trim() : ''
        });

        res.status(201).json({
            message: "မြို့နယ်ကို အောင်မြင်စွာ ဖန်တီးပြီးပါပြီ",
            township: newTownship
        });
    } catch (error) {
        if (error.code === 11000) { // MongoDB duplicate key error
            return res.status(409).json({
                message: "ဤမြို့နယ်နာမည်နှင့် ဘရန်ချ်သည် ရှိပြီးသားဖြစ်သည်"
            });
        }
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}

// In your updateTownship controller
export async function updateTownship(req, res) {
    try {
        const { id } = req.params;
        const { name, branch, teacher } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'မြို့နယ် ID မှားနေသည်' });
        }

        const updateData = {};
        if (name) updateData.name = name.toLowerCase().trim();
        if (branch) updateData.branch = branch.toLowerCase().trim();
        if (teacher !== undefined) updateData.teacher = teacher.toLowerCase().trim();

        const updatedTownship = await Township.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!updatedTownship) {
            return res.status(404).json({ message: "မြို့နယ်မတွေ့ပါ" });
        }

        res.status(200).json({
            message: "မြို့နယ်ကို အောင်မြင်စွာ အပ်ဒိတ်လုပ်ပြီးပါပြီ",
            township: updatedTownship
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "ဤမြို့နယ်နာမည်နှင့် ဘရန်ချ်သည် ရှိပြီးသားဖြစ်သည်"
            });
        }
        console.error("Update township error:", error);
        res.status(500).json({ message: "ဆာဗာအမှား" });
    }
}
/**
 * @desc    Delete township
 * @route   DELETE /api/certificate/township/:id
 */
export async function deleteTownship(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'မြို့နယ် ID မှားနေသည်' });
        }

        await Course.deleteMany({ township_id: id }); // Changed from user_id to township_id
        const township = await Township.findByIdAndDelete(id);

        if (!township) {
            return res.status(404).json({ message: 'မြို့နယ်မတွေ့ပါ' });
        }

        res.status(200).json({
            message: 'မြို့နယ်နှင့် သက်ဆိုင်ရာသင်တန်းများကို အောင်မြင်စွာ ဖျက်ပြီးပါပြီ'
        });
    } catch (error) {
        console.error('Delete township error:', error);
        res.status(500).json({ message: 'ဆာဗာအမှား' });
    }
}