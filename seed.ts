import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Level } from './server/models/Level.js';

dotenv.config();

const levels = [
  { id: 1, targetScore: 1000, moves: 30, difficulty: 'easy' },
  { id: 2, targetScore: 2500, moves: 25, difficulty: 'easy' },
  { id: 3, targetScore: 5000, moves: 20, difficulty: 'medium' },
  { id: 4, targetScore: 7500, moves: 25, difficulty: 'medium' },
  { id: 5, targetScore: 10000, moves: 30, difficulty: 'hard' },
  { id: 6, targetScore: 15000, moves: 35, difficulty: 'hard' },
];

async function seed() {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/match3';
  
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding');

    // Clear existing levels
    await Level.deleteMany({});
    console.log('Cleared existing levels');

    // Insert new levels
    await Level.insertMany(levels);
    console.log(`Seeded ${levels.length} levels`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
