import { Router } from 'express';
import { initPlayer } from '../controllers/playerController.js';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';

const router = Router();

const initSchema = z.object({
  body: z.object({
    guestId: z.string().uuid(),
  }),
});

router.post('/init', validate(initSchema), initPlayer);

export default router;
