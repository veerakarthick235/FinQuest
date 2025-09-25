import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import questRoutes from './routes/quests.js';
import userRoutes from './routes/users.js';
import { seedQuests } from './controllers/questController.js';
import { seedUser } from './controllers/userController.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/quests', questRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // Run the seeder functions on server start
  seedQuests();
  seedUser();
});