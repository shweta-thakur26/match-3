import { Router } from 'express';
import { startSession, endSession } from '../controllers/sessionController.js';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

const startSchema = z.object({
  body: z.object({
    guestId: z.string().uuid(),
    levelId: z.number().int().positive(),
  }),
});

const endSchema = z.object({
  body: z.object({
    sessionId: z.string(),
    score: z.number().int().nonnegative(),
    movesUsed: z.number().int().nonnegative(),
    completed: z.boolean(),
  }),
});

router.post('/start', authMiddleware, validate(startSchema), startSession);
router.post('/end', authMiddleware, validate(endSchema), endSession);

export default router;
