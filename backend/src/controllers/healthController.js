import { validationResult } from 'express-validator';
import DailyStat from '../models/DailyStat.js';
import User from '../models/User.js';

const calculateHealthScore = ({ waterIntake, calories, sleepHours, weight }, profile) => {
  let score = 70;
  if (waterIntake) {
    score += Math.min(10, (waterIntake / 3) * 10);
  }
  if (sleepHours) {
    const diff = Math.abs(sleepHours - 7);
    score += Math.max(0, 10 - diff * 2);
  }
  if (calories && profile?.activityLevel) {
    const activityTargets = {
      sedentary: 1800,
      light: 2000,
      moderate: 2200,
      active: 2500,
    };
    const diff = Math.abs(calories - (activityTargets[profile.activityLevel] || 2000));
    score += Math.max(0, 10 - diff / 100);
  }
  if (weight && profile?.weight) {
    const diff = Math.abs(weight - profile.weight);
    score += Math.max(0, 10 - diff);
  }
  return Math.min(100, Math.round(score));
};

export const addDailyStat = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { date, waterIntake, calories, sleepHours, weight, notes } = req.body;

  const normalizedDate = date ? new Date(date) : new Date();
  normalizedDate.setHours(0, 0, 0, 0);

  const stat = await DailyStat.findOneAndUpdate(
    { user: req.userId, date: normalizedDate },
    { waterIntake, calories, sleepHours, weight, notes, user: req.userId, date: normalizedDate },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  res.status(201).json({ stat });
};

export const getDailyStats = async (req, res) => {
  const stats = await DailyStat.find({ user: req.userId })
    .sort({ date: -1 })
    .limit(30);
  res.json({ stats });
};

export const getDashboardSummary = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const stats = await DailyStat.find({ user: req.userId }).sort({ date: -1 }).limit(14);
  const latest = stats[0];
  const profile = user.profile;
  const healthScore = latest ? calculateHealthScore(latest, profile) : 60;

  res.json({
    healthScore,
    latest: latest || null,
    history: stats.reverse(),
    profile,
  });
};
