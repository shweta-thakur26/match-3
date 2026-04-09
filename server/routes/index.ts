import { Router } from 'express';
import playerRoutes from './playerRoutes.js';
import levelRoutes from './levelRoutes.js';
import progressRoutes from './progressRoutes.js';
import sessionRoutes from './sessionRoutes.js';
import leaderboardRoutes from './leaderboardRoutes.js';

const router = Router();

router.use('/player', playerRoutes);
router.use('/levels', levelRoutes);
router.use('/progress', progressRoutes);
router.use('/session', sessionRoutes);
router.use('/leaderboard', leaderboardRoutes);

export default router;
