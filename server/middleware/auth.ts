import { Request, Response, NextFunction } from 'express';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const guestId = req.headers['x-guest-id'];

  if (!guestId || typeof guestId !== 'string') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'x-guest-id header is required'
    });
  }

  req.guestId = guestId;
  next();
};

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      guestId?: string;
    }
  }
}
