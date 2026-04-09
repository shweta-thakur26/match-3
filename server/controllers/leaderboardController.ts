import { Request, Response, NextFunction } from 'express';
import { Progress } from '../models/Progress.js';

export const getGlobalLeaderboard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const leaderboard = await Progress.find()
      .sort({ totalScore: -1 })
      .limit(50)
      .select('guestId totalScore unlockedLevels');
    
    res.status(200).json(leaderboard);
  } catch (error) {
    next(error);
  }
};

export const getLevelLeaderboard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const levelId = parseInt(req.params.id);
    
    // This is a bit more complex since starsPerLevel is an array
    // We can use aggregation for better performance
    const leaderboard = await Progress.aggregate([
      { $unwind: '$starsPerLevel' },
      { $match: { 'starsPerLevel.levelId': levelId } },
      { $sort: { 'starsPerLevel.bestScore': -1 } },
      { $limit: 50 },
      {
        $project: {
          guestId: 1,
          bestScore: '$starsPerLevel.bestScore',
          stars: '$starsPerLevel.stars'
        }
      }
    ]);

    res.status(200).json(leaderboard);
  } catch (error) {
    next(error);
  }
};
