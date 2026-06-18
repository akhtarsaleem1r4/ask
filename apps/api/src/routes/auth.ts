import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import passport from 'passport';
import { body, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';
const JWT_EXPIRATION = '7d';

// Register with email/password
router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    body('name').optional().trim(),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password, name } = req.body;

      // TODO: Check if user exists in database
      // TODO: Hash password
      // TODO: Create user

      const token = jwt.sign(
        { id: uuidv4(), email, plan: 'free' },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRATION }
      );

      res.status(201).json({
        success: true,
        data: {
          token,
          user: { id: uuidv4(), email, name, plan: 'free' },
        },
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ error: 'Registration failed' });
    }
  }
);

// Login with email/password
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;

      // TODO: Verify user credentials
      // TODO: Check password hash

      const token = jwt.sign(
        { id: uuidv4(), email, plan: 'free' },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRATION }
      );

      res.json({
        success: true,
        data: {
          token,
          user: { id: uuidv4(), email, plan: 'free' },
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(401).json({ error: 'Invalid credentials' });
    }
  }
);

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  (req: Request, res: Response) => {
    const user = req.user as any;
    
    const token = jwt.sign(
      { id: user.id, email: user.email, plan: user.plan || 'free' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRATION }
    );

    // Redirect to frontend with token
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    res.redirect(`${frontendUrl}/auth/callback?token=${token}`);
  }
);

// Send OTP for email verification
router.post(
  '/otp/send',
  [body('email').isEmail().normalizeEmail()],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email } = req.body;

      // TODO: Generate OTP
      // TODO: Send OTP via email using SES/SendGrid
      // TODO: Store OTP in Redis with TTL

      res.json({
        success: true,
        message: 'OTP sent to your email',
      });
    } catch (error) {
      console.error('OTP send error:', error);
      res.status(500).json({ error: 'Failed to send OTP' });
    }
  }
);

// Verify OTP
router.post(
  '/otp/verify',
  [
    body('email').isEmail().normalizeEmail(),
    body('otp').isLength({ min: 6, max: 6 }),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, otp } = req.body;

      // TODO: Verify OTP from Redis
      // TODO: Mark email as verified

      res.json({
        success: true,
        message: 'Email verified successfully',
      });
    } catch (error) {
      console.error('OTP verify error:', error);
      res.status(400).json({ error: 'Invalid or expired OTP' });
    }
  }
);

// Logout (client-side token removal, but we can blacklist tokens)
router.post('/logout', async (req: Request, res: Response) => {
  // TODO: Add token to blacklist in Redis
  res.json({ success: true, message: 'Logged out successfully' });
});

export { router as authRoutes };
