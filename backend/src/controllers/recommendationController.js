import Food from '../models/Food.js';
import Remedy from '../models/Remedy.js';
import User from '../models/User.js';

export const getFeaturedFoods = async (req, res) => {
  const foods = await Food.find({ isFeatured: true }).limit(6);
  res.json({ foods });
};

export const getFoodsByDisease = async (req, res) => {
  const { disease } = req.query;
  const query = disease ? { diseases: disease } : {};
  const foods = await Food.find(query).limit(12);
  res.json({ foods });
};

export const getRemedyOfTheDay = async (req, res) => {
  const remedies = await Remedy.find();
  if (remedies.length === 0) {
    return res.json({ remedy: null });
  }
  const index = new Date().getDate() % remedies.length;
  res.json({ remedy: remedies[index] });
};

export const getRemedies = async (req, res) => {
  const { disease } = req.query;
  const query = disease ? { diseases: disease } : {};
  const remedies = await Remedy.find(query);
  res.json({ remedies });
};

export const getPersonalizedFoods = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  const diseases = user.profile?.diseases || [];
  const foods = await Food.find(diseases.length ? { diseases: { $in: diseases } } : {})
    .limit(10)
    .lean();

  res.json({ foods, diseases });
};
