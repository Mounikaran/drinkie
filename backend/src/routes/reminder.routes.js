const express = require('express');
const router = express.Router();
const reminderService = require('../services/reminder.service');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { validate, createReminderSchema } = require('../utils/validators');

// All reminder routes require authentication
router.use(authMiddleware);

// POST /reminder/create
router.post('/create', validate(createReminderSchema), async (req, res) => {
  try {
    const reminder = await reminderService.createReminder(req.user.userId, req.body);
    res.status(201).json({
      message: '⏰ Reminder created successfully!',
      reminder
    });
  } catch (error) {
    console.error('Create reminder error:', error);
    res.status(500).json({
      error: 'Creation Failed',
      message: error.message || 'Failed to create reminder'
    });
  }
});

// GET /reminder/list
router.get('/list', async (req, res) => {
  try {
    const reminders = await reminderService.getReminders(req.user.userId);
    res.json({ reminders });
  } catch (error) {
    console.error('Get reminders error:', error);
    res.status(500).json({
      error: 'Fetch Failed',
      message: error.message || 'Failed to get reminders'
    });
  }
});

// PUT /reminder/:id
router.put('/:id', async (req, res) => {
  try {
    const reminder = await reminderService.updateReminder(
      req.user.userId, 
      req.params.id, 
      req.body
    );
    res.json({
      message: 'Reminder updated successfully',
      reminder
    });
  } catch (error) {
    console.error('Update reminder error:', error);
    res.status(error.status || 500).json({
      error: 'Update Failed',
      message: error.message || 'Failed to update reminder'
    });
  }
});

// DELETE /reminder/:id
router.delete('/:id', async (req, res) => {
  try {
    await reminderService.deleteReminder(req.user.userId, req.params.id);
    res.json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    console.error('Delete reminder error:', error);
    res.status(error.status || 500).json({
      error: 'Deletion Failed',
      message: error.message || 'Failed to delete reminder'
    });
  }
});

module.exports = router;
