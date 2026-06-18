import { Strategy as GoogleStrategy, Profile } from 'passport-google-oauth20';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { PassportStatic } from 'passport';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';

export const setupPassport = (passport: PassportStatic) => {
  // Google OAuth Strategy
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID || '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3001/api/auth/google/callback',
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // TODO: Find or create user in database
          const user = {
            id: profile.id,
            email: profile.emails?.[0]?.value,
            name: profile.displayName,
            googleId: profile.id,
            plan: 'free' as const,
          };
          
          return done(null, user);
        } catch (error) {
          return done(error as Error);
        }
      }
    )
  );

  // JWT Strategy for API authentication
  passport.use(
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: JWT_SECRET,
      },
      async (payload, done) => {
        try {
          // TODO: Verify user exists in database
          const user = {
            id: payload.id,
            email: payload.email,
            plan: payload.plan || 'free',
          };
          
          return done(null, user);
        } catch (error) {
          return done(error as Error, false);
        }
      }
    )
  );
};

// Middleware to require authentication
export const requireAuth = (req: any, res: any, next: any) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};

// Middleware to require specific plan level
export const requirePlan = (...allowedPlans: string[]) => {
  return (req: any, res: any, next: any) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    const userPlan = req.user.plan || 'free';
    if (!allowedPlans.includes(userPlan)) {
      return res.status(403).json({ 
        error: 'Insufficient plan level',
        required: allowedPlans,
        current: userPlan,
      });
    }
    
    next();
  };
};
