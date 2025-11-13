import { Router } from 'express';
import { body } from 'express-validator';
import authMiddleware from '../middleware/authMiddleware.js';
import { addDailyStat, getDailyStats, getDashboardSummary } from '../controllers/healthController.js';

const router = Router();

router.use(authMiddleware);

router.post(
  '/stats',
  [
    body('date').optional().isISO8601(),
    body('waterIntake').optional().isFloat({ min: 0, max: 10 }),
    body('calories').optional().isFloat({ min: 0, max: 5000 }),
    body('sleepHours').optional().isFloat({ min: 0, max: 24 }),
    body('weight').optional().isFloat({ min: 30, max: 250 }),
  ],
  addDailyStat,
);

router.get('/stats', getDailyStats);
router.get('/summary', getDashboardSummary);

export default router;
