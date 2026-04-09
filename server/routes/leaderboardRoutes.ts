import { Router } from 'express';
import { getGlobalLeaderboard, getLevelLeaderboard } from '../controllers/leaderboardController.js';

const router = Router();

router.get('/global', getGlobalLeaderboard);
router.get('/level/:id', getLevelLeaderboard);

export default router;
