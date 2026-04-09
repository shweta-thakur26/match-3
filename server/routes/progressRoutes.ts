import { Router } from 'express';
import { getProgress, updateProgress } from '../controllers/progressController.js';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

const updateSchema = z.object({
  body: z.object({
    guestId: z.string().uuid(),
    levelId: z.number().int().positive(),
    score: z.number().int().nonnegative(),
    stars: z.number().int().min(0).max(3),
    completed: z.boolean(),
  }),
});

router.get('/:guestId', authMiddleware, getProgress);
router.post('/update', authMiddleware, validate(updateSchema), updateProgress);

export default router;
