import express from 'express';
const router = express.Router();
import * as waterService from '../services/water.service.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { validate, waterLogSchema } from '../utils/validators.js';

// All water routes require authentication
router.use(authMiddleware);

// POST /water/log
router.post('/log', validate(waterLogSchema), async (req, res) => {
  try {
    const log = await waterService.logWaterIntake(req.user.userId, req.body);
    res.status(201).json({
      message: '💧 Water intake logged successfully!',
      log
    });
  } catch (error) {
    console.error('Log water error:', error);
    res.status(500).json({
      error: 'Logging Failed',
      message: error.message || 'Failed to log water intake'
    });
  }
});

// GET /water/today
router.get('/today', async (req, res) => {
  try {
    const todayData = await waterService.getTodayLogs(req.user.userId);
    res.json(todayData);
  } catch (error) {
    console.error('Get today logs error:', error);
    res.status(500).json({
      error: 'Fetch Failed',
      message: error.message || 'Failed to get today\'s logs'
    });
  }
});

export default router;
