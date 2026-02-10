// models/Township.js
import mongoose from "mongoose";
import uniqueValidator from 'mongoose-unique-validator';

const townshipSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },
        branch: {
            type: String,
            lowercase: true,
            trim: true,
        },
        teacher: {
            type: String,
            lowercase: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

// Add unique validator plugin
townshipSchema.plugin(uniqueValidator, {
    message: 'ဤမြို့နယ်နာမည်နှင့် ဘရန်ချ်သည် ရှိပြီးသားဖြစ်သည်'
});

// Add unique compound index
townshipSchema.index({ name: 1, branch: 1 }, { unique: true });

const Township = mongoose.model('Township', townshipSchema);

export default Township;