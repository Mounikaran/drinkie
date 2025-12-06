import express from 'express';
const router = express.Router();
import * as authService from '../services/auth.service.js';
import { validate, signupSchema, loginSchema } from '../utils/validators.js';
import { authRateLimitMiddleware } from '../middlewares/rateLimit.middleware.js';

// POST /auth/signup
router.post('/signup', authRateLimitMiddleware, validate(signupSchema), async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const result = await authService.signup({ email, password, name });
    res.status(201).json(result);
  } catch (error) {
    console.error('Signup error:', error);
    
    if (error.name === 'UsernameExistsException') {
      return res.status(409).json({
        error: 'Conflict',
        message: 'An account with this email already exists'
      });
    }
    
    res.status(500).json({
      error: 'Registration Failed',
      message: error.message || 'Failed to create account'
    });
  }
});

// POST /auth/login
router.post('/login', authRateLimitMiddleware, validate(loginSchema), async (req, res) => {
  try {
    const { email, password } = req.body;
    const tokens = await authService.login({ email, password });
    res.json(tokens);
  } catch (error) {
    console.error('Login error:', error);
    
    if (error.name === 'NotAuthorizedException') {
      return res.status(401).json({
        error: 'Authentication Failed',
        message: 'Invalid email or password'
      });
    }
    
    if (error.name === 'UserNotConfirmedException') {
      return res.status(403).json({
        error: 'Account Not Verified',
        message: 'Please verify your email before logging in'
      });
    }
    
    res.status(500).json({
      error: 'Login Failed',
      message: error.message || 'Failed to authenticate'
    });
  }
});

export default router;
