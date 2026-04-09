import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { Level } from './server/models/Level.js';

// Load env vars
dotenv.config();

import apiRoutes from './server/routes/index.js';
import { errorMiddleware } from './server/middleware/error.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedLevels() {
  const levels = [
    { id: 1, targetScore: 1000, moves: 30, difficulty: 'easy' },
    { id: 2, targetScore: 2500, moves: 25, difficulty: 'easy' },
    { id: 3, targetScore: 5000, moves: 20, difficulty: 'medium' },
    { id: 4, targetScore: 7500, moves: 25, difficulty: 'medium' },
    { id: 5, targetScore: 10000, moves: 30, difficulty: 'hard' },
    { id: 6, targetScore: 15000, moves: 35, difficulty: 'hard' },
  ];
  
  const count = await Level.countDocuments();
  if (count === 0) {
    await Level.insertMany(levels);
    console.log('Seeded initial levels');
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust proxy for rate limiting behind Cloud Run/Nginx
  app.set('trust proxy', 1);

  // Security & Middleware
  app.use(helmet({
    contentSecurityPolicy: false,
  }));
  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.json());

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000, // Increased for dev/testing
    message: 'Too many requests from this IP, please try again later.',
    validate: { trustProxy: false }, // Disable the warning since we set trust proxy above
  });
  app.use('/api/', limiter);

  // Database Connection
  let MONGODB_URI = process.env.MONGODB_URI;
  
  if (!MONGODB_URI) {
    console.log('No MONGODB_URI found, starting MongoMemoryServer...');
    const mongod = await MongoMemoryServer.create();
    MONGODB_URI = mongod.getUri();
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    await seedLevels();
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }

  // API Routes
  app.use('/api/v1', apiRoutes);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Error handling
  app.use(errorMiddleware);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
