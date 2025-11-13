import { validationResult } from 'express-validator';
import User from '../models/User.js';

export const getProfile = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  return res.json({ profile: user.profile || null, user });
};

export const updateProfile = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { height, weight, activityLevel, diseases } = req.body;
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  user.profile = {
    height,
    weight,
    activityLevel,
    diseases: Array.isArray(diseases) ? diseases : [],
    updatedAt: new Date(),
  };

  await user.save();

  res.json({ profile: user.profile, user });
};
