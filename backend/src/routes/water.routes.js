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

// GET /water/logs - Get logs with optional date filtering
router.get('/logs', async (req, res) => {
  try {
    const { startDate, endDate, date } = req.query;
    
    let logs;
    if (date) {
      // Single date filter
      const start = new Date(date).toISOString();
      const end = new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000).toISOString();
      logs = await waterService.getLogsByDateRange(req.user.userId, start, end);
    } else if (startDate && endDate) {
      // Date range filter
      logs = await waterService.getLogsByDateRange(req.user.userId, startDate, endDate);
    } else {
      // Default: last 30 days
      const end = new Date().toISOString();
      const start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
      logs = await waterService.getLogsByDateRange(req.user.userId, start, end);
    }
    
    res.json({
      logs,
      count: logs.length
    });
  } catch (error) {
    console.error('Get logs error:', error);
    res.status(500).json({
      error: 'Fetch Failed',
      message: error.message || 'Failed to get water logs'
    });
  }
});

// PUT /water/logs/:logId - Update a water log
router.put('/logs/:logId', validate(waterLogSchema), async (req, res) => {
  try {
    const { logId } = req.params;
    const updatedLog = await waterService.updateWaterLog(req.user.userId, logId, req.body);
    res.json({
      message: 'Water log updated successfully',
      log: updatedLog
    });
  } catch (error) {
    console.error('Update log error:', error);
    res.status(500).json({
      error: 'Update Failed',
      message: error.message || 'Failed to update water log'
    });
  }
});

// DELETE /water/logs/:logId - Delete a water log
router.delete('/logs/:logId', async (req, res) => {
  try {
    const { logId } = req.params;
    await waterService.deleteWaterLog(req.user.userId, logId);
    res.json({
      message: 'Water log deleted successfully'
    });
  } catch (error) {
    console.error('Delete log error:', error);
    res.status(500).json({
      error: 'Delete Failed',
      message: error.message || 'Failed to delete water log'
    });
  }
});

export default router;
