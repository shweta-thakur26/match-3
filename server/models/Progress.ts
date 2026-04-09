import mongoose, { Schema, Document } from 'mongoose';

export interface IProgress extends Document {
  guestId: string;
  currentLevel: number;
  unlockedLevels: number;
  totalScore: number;
  starsPerLevel: { levelId: number; stars: number; bestScore: number }[];
}

const ProgressSchema: Schema = new Schema({
  guestId: { type: String, required: true, unique: true, index: true },
  currentLevel: { type: Number, default: 1 },
  unlockedLevels: { type: Number, default: 1 },
  totalScore: { type: Number, default: 0 },
  starsPerLevel: [{
    levelId: { type: Number, required: true },
    stars: { type: Number, default: 0 },
    bestScore: { type: Number, default: 0 }
  }]
}, { timestamps: true });

export const Progress = mongoose.model<IProgress>('Progress', ProgressSchema);
