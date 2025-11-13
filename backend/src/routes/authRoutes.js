import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login } from '../controllers/authController.js';

const router = Router();

router.post(
  '/signup',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('age').optional().isInt({ min: 0, max: 120 }),
    body('gender').optional().isIn(['male', 'female', 'other']),
  ],
  signup,
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  login,
);

export default router;
