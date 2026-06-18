import { Request, Response, NextFunction } from 'express';
import Redis from 'ioredis';
import { UserPlan } from '../types/user';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Rate limits by plan
const RATE_LIMITS = {
  free: { requests: 10, sizeMB: 10 },
  week: { requests: 100, sizeMB: 500 },
  monthly: { requests: 200, sizeMB: 500 },
  annual: { requests: 500, sizeMB: 500 },
};

export const rateLimitMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const userId = (req.user as any)?.id || ip;
    const userPlan: UserPlan = (req.user as any)?.plan || 'free';
    
    const key = `ratelimit:${userId}:${Math.floor(Date.now() / 3600000)}`; // Hourly window
    
    const currentCount = await redis.incr(key);
    if (currentCount === 1) {
      await redis.expire(key, 3600); // 1 hour TTL
    }
    
    const limit = RATE_LIMITS[userPlan].requests;
    
    // Set rate limit headers
    res.set('X-RateLimit-Limit', limit.toString());
    res.set('X-RateLimit-Remaining', Math.max(0, limit - currentCount).toString());
    res.set('X-RateLimit-Reset', (Math.floor(Date.now() / 3600000) + 1) * 3600000);
    
    if (currentCount > limit) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please upgrade your plan or try again later.',
        retryAfter: 3600 - (Date.now() % 3600000),
      });
    }
    
    next();
  } catch (error) {
    console.error('Rate limit error:', error);
    next(); // Fail open - allow request if Redis is down
  }
};

export const checkFileSizeLimit = (plan: UserPlan) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const maxSize = RATE_LIMITS[plan].sizeMB * 1024 * 1024;
    
    const contentLength = req.headers['content-length'];
    if (contentLength && parseInt(contentLength) > maxSize) {
      return res.status(413).json({
        error: 'File too large',
        message: `Maximum file size for your plan is ${RATE_LIMITS[plan].sizeMB}MB`,
      });
    }
    
    next();
  };
};

export const getUsageStats = async (userId: string) => {
  const key = `ratelimit:${userId}:${Math.floor(Date.now() / 3600000)}`;
  const count = await redis.get(key);
  
  return {
    requestsUsed: parseInt(count || '0'),
    requestsLimit: RATE_LIMITS.free.requests, // Should get from user plan
    resetTime: (Math.floor(Date.now() / 3600000) + 1) * 3600000,
  };
};
