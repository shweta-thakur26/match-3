import mongoose, { Schema, Document } from 'mongoose';

export interface ILevel extends Document {
  id: number;
  targetScore: number;
  moves: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

const LevelSchema: Schema = new Schema({
  id: { type: Number, required: true, unique: true },
  targetScore: { type: Number, required: true },
  moves: { type: Number, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
});

export const Level = mongoose.model<ILevel>('Level', LevelSchema);
