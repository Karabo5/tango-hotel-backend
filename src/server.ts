import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

// Database connection
import './config/db';

// Routes
import userRoutes from './routes/userRoutes';
import adminRoutes from './routes/adminRoutes';
import roomsRouter from './routes/rooms';

const app = express();

// ✅ Clean, conflict-free port setup
const rawPort = process.env.PORT;
const PORT = rawPort ? parseInt(rawPort, 10) : 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/rooms', roomsRouter);

// Server listener
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
