import { Request, Response, NextFunction } from 'express';
import { Progress } from '../models/Progress.js';
import { Level } from '../models/Level.js';

export const getProgress = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { guestId } = req.params;
    const progress = await Progress.findOne({ guestId });
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }
    res.status(200).json(progress);
  } catch (error) {
    next(error);
  }
};

export const updateProgress = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { guestId, levelId, score, stars, completed } = req.body;

    let progress = await Progress.findOne({ guestId });
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }

    // Find if this level was already played
    const levelIndex = progress.starsPerLevel.findIndex(l => l.levelId === levelId);
    
    if (levelIndex > -1) {
      // Update best score and stars if better
      if (score > progress.starsPerLevel[levelIndex].bestScore) {
        progress.starsPerLevel[levelIndex].bestScore = score;
      }
      if (stars > progress.starsPerLevel[levelIndex].stars) {
        progress.starsPerLevel[levelIndex].stars = stars;
      }
    } else {
      // Add new level progress
      progress.starsPerLevel.push({ levelId, stars, bestScore: score });
    }

    if (completed) {
      // Unlock next level if this was the current highest
      if (levelId === progress.unlockedLevels) {
        progress.unlockedLevels += 1;
      }
      // Update current level to next one
      progress.currentLevel = Math.max(progress.currentLevel, levelId + 1);
    }

    // Recalculate total score
    progress.totalScore = progress.starsPerLevel.reduce((sum, l) => sum + l.bestScore, 0);

    await progress.save();
    res.status(200).json(progress);
  } catch (error) {
    next(error);
  }
};
