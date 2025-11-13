import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './utils/connectDB.js';
import seedDatabase from './utils/seed.js';
import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import recommendationRoutes from './routes/recommendationRoutes.js';

dotenv.config();

const createServer = async () => {
  await connectDB();
  await seedDatabase();

  const app = express();
  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || '*',
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/api/status', (req, res) => {
    res.json({ status: 'ok', message: 'AnnapurnaAI API running' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/profile', profileRoutes);
  app.use('/api/health', healthRoutes);
  app.use('/api/recommendations', recommendationRoutes);

  app.use((req, res) => {
    res.status(404).json({ message: 'Not Found' });
  });

  return app;
};

export default createServer;
