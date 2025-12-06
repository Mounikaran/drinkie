const rateLimit = require('express-rate-limit');

/**
 * Rate limiting middleware
 * Limits requests per IP to prevent abuse
 */
const rateLimitMiddleware = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too Many Requests',
    message: 'You have exceeded the rate limit. Please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Skip rate limiting in local development
  skip: (req) => process.env.STAGE === 'local'
});

/**
 * Stricter rate limit for auth endpoints
 */
const authRateLimitMiddleware = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 auth requests per windowMs
  message: {
    error: 'Too Many Requests',
    message: 'Too many authentication attempts. Please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => process.env.STAGE === 'local'
});

module.exports = { rateLimitMiddleware, authRateLimitMiddleware };
