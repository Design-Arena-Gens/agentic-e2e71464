import mongoose from 'mongoose';

const DailyStatSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    waterIntake: Number,
    calories: Number,
    sleepHours: Number,
    weight: Number,
    notes: String,
  },
  { timestamps: true },
);

DailyStatSchema.index({ user: 1, date: -1 }, { unique: true });

const DailyStat =
  mongoose.models.DailyStat || mongoose.model('DailyStat', DailyStatSchema);

export default DailyStat;
