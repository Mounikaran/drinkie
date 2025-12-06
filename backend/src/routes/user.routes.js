import express from 'express';
const router = express.Router();
import * as userService from '../services/user.service.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { validate, updateSettingsSchema } from '../utils/validators.js';

// All user routes require authentication
router.use(authMiddleware);

// GET /user/profile
router.get('/profile', async (req, res) => {
  try {
    const profile = await userService.getProfile(req.user.userId);
    res.json(profile);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(error.status || 500).json({
      error: error.name || 'Error',
      message: error.message || 'Failed to get profile'
    });
  }
});

// PUT /user/settings
router.put('/settings', validate(updateSettingsSchema), async (req, res) => {
  try {
    const updatedProfile = await userService.updateSettings(req.user.userId, req.body);
    res.json(updatedProfile);
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(error.status || 500).json({
      error: error.name || 'Error',
      message: error.message || 'Failed to update settings'
    });
  }
});

export default router;
