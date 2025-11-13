import { Router } from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  getFeaturedFoods,
  getFoodsByDisease,
  getRemedyOfTheDay,
  getRemedies,
  getPersonalizedFoods,
} from '../controllers/recommendationController.js';

const router = Router();

router.get('/featured', getFeaturedFoods);
router.get('/foods', getFoodsByDisease);
router.get('/remedy-of-the-day', getRemedyOfTheDay);
router.get('/remedies', getRemedies);
router.get('/personalized', authMiddleware, getPersonalizedFoods);

export default router;
