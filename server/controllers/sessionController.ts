import { Request, Response, NextFunction } from 'express';
import { GameSession } from '../models/GameSession.js';
import { Level } from '../models/Level.js';

export const startSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { guestId, levelId } = req.body;
    
    const level = await Level.findOne({ id: levelId });
    if (!level) {
      return res.status(404).json({ message: 'Level not found' });
    }

    const session = await GameSession.create({
      guestId,
      levelId,
    });

    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
};

export const endSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { sessionId, score, movesUsed, completed } = req.body;

    const session = await GameSession.findById(sessionId);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Anti-cheat: basic sanity check
    const level = await Level.findOne({ id: session.levelId });
    if (level) {
      // If score is ridiculously high compared to moves
      if (score > level.targetScore * 10 && movesUsed < level.moves / 2) {
        // Log potential cheating
        console.warn(`Potential cheating detected for guest ${session.guestId} on level ${session.levelId}`);
      }
    }

    session.score = score;
    session.movesUsed = movesUsed;
    session.completed = completed;
    await session.save();

    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
};
