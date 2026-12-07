import rateLimit from 'express-rate-limit';
import { env } from '../config/env';

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => env.isTest,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      status: 429,
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many attempts, please try again in a few minutes',
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
    });
  },
});
