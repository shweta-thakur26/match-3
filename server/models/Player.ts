import mongoose, { Schema, Document } from 'mongoose';

export interface IPlayer extends Document {
  guestId: string;
  createdAt: Date;
  lastActiveAt: Date;
}

const PlayerSchema: Schema = new Schema({
  guestId: { type: String, required: true, unique: true, index: true },
  lastActiveAt: { type: Date, default: Date.now },
}, { timestamps: true });

export const Player = mongoose.model<IPlayer>('Player', PlayerSchema);
