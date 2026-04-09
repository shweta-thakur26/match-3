import { Request, Response, NextFunction } from 'express';
import { Player } from '../models/Player.js';
import { Progress } from '../models/Progress.js';

export const initPlayer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { guestId } = req.body;

    // Use findOneAndUpdate with upsert to handle race conditions atomically
    const player = await Player.findOneAndUpdate(
      { guestId },
      { $set: { lastActiveAt: new Date() } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Ensure progress exists
    const progress = await Progress.findOne({ guestId });
    if (!progress) {
      try {
        await Progress.create({ guestId });
      } catch (err: any) {
        // Ignore duplicate key error for progress if another request created it
        if (err.code !== 11000) throw err;
      }
    }

    res.status(200).json(player);
  } catch (error) {
    next(error);
  }
};
