import { Router } from 'express';
import { body } from 'express-validator';
import authMiddleware from '../middleware/authMiddleware.js';
import { getProfile, updateProfile } from '../controllers/profileController.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getProfile);

router.put(
  '/',
  [
    body('height').isFloat({ min: 90, max: 240 }).withMessage('Height must be between 90 and 240 cm'),
    body('weight').isFloat({ min: 30, max: 250 }).withMessage('Weight must be between 30 and 250 kg'),
    body('activityLevel')
      .isIn(['sedentary', 'light', 'moderate', 'active'])
      .withMessage('Invalid activity level'),
    body('diseases').isArray().withMessage('Diseases must be an array'),
  ],
  updateProfile,
);

export default router;
