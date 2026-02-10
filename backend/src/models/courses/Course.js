// Course.js
import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator'; // 1. 导入插件

const courseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        township_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Township',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

courseSchema.index({ name: 1, township_id: 1 }, { unique: true });

courseSchema.plugin(uniqueValidator, {
    message: 'သင်တန်းအမည် "{VALUE}" သည် ဤမြို့နယ်အတွက် ရှိပြီးသားဖြစ်ပါသည်။'
});

const Course = mongoose.model('Course', courseSchema);
export default Course;