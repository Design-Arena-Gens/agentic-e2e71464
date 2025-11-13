import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    height: Number,
    weight: Number,
    activityLevel: {
      type: String,
      enum: ['sedentary', 'light', 'moderate', 'active'],
    },
    diseases: [String],
    updatedAt: Date,
  },
  { _id: false },
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    age: Number,
    gender: { type: String, enum: ['male', 'female', 'other'] },
    profile: profileSchema,
  },
  { timestamps: true },
);

UserSchema.methods.toJSON = function toJSON() {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

const User = mongoose.models.User || mongoose.model('User', UserSchema);

export default User;
