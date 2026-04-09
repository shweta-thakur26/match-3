import mongoose, { Schema, Document } from 'mongoose';

export interface IGameSession extends Document {
  guestId: string;
  levelId: number;
  score: number;
  movesUsed: number;
  completed: boolean;
  createdAt: Date;
}

const GameSessionSchema: Schema = new Schema({
  guestId: { type: String, required: true, index: true },
  levelId: { type: Number, required: true },
  score: { type: Number, default: 0 },
  movesUsed: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

export const GameSession = mongoose.model<IGameSession>('GameSession', GameSessionSchema);
