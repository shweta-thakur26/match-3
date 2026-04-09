import { Request, Response, NextFunction } from 'express';
import { Level } from '../models/Level.js';

export const getLevels = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const levels = await Level.find().sort({ id: 1 });
    res.status(200).json(levels);
  } catch (error) {
    next(error);
  }
};

export const getLevelById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const level = await Level.findOne({ id: parseInt(req.params.id) });
    if (!level) {
      return res.status(404).json({ message: 'Level not found' });
    }
    res.status(200).json(level);
  } catch (error) {
    next(error);
  }
};
