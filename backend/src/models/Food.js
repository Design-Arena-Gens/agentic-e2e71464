import mongoose from 'mongoose';

const FoodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    benefits: [String],
    nutrients: [String],
    ingredients: [String],
    diseases: [String],
    isFeatured: { type: Boolean, default: false },
    image: String,
  },
  { timestamps: true },
);

const Food = mongoose.models.Food || mongoose.model('Food', FoodSchema);

export default Food;
