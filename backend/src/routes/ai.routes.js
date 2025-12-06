const express = require('express');
const router = express.Router();
const aiService = require('../services/ai.service');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { validate, generateMessageSchema } = require('../utils/validators');

// All AI routes require authentication
router.use(authMiddleware);

// POST /ai/generate-message
router.post('/generate-message', validate(generateMessageSchema), async (req, res) => {
  try {
    const { tone, messageType } = req.body;
    const result = await aiService.generateMessage(req.user.userId, { tone, messageType });
    
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Generate message error:', error);
    res.status(500).json({
      error: 'Generation Failed',
      message: error.message || 'Failed to generate AI message'
    });
  }
});

// GET /ai/today-summary
router.get('/today-summary', async (req, res) => {
  try {
    const summary = await aiService.getTodaySummary(req.user.userId);
    res.json({
      success: true,
      ...summary
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({
      error: 'Summary Failed',
      message: error.message || 'Failed to generate summary'
    });
  }
});

// GET /ai/messages - Get AI message history
router.get('/messages', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const messages = await aiService.getMessageHistory(req.user.userId, limit);
    res.json({ messages });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({
      error: 'Fetch Failed',
      message: error.message || 'Failed to get message history'
    });
  }
});

module.exports = router;
