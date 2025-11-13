import mongoose from 'mongoose';

const RemedySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    use: { type: String, required: true },
    diseases: [String],
  },
  { timestamps: true },
);

const Remedy = mongoose.models.Remedy || mongoose.model('Remedy', RemedySchema);

export default Remedy;
