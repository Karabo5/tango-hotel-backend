import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import './config/db';

import userRoutes from './routes/userRoutes';
import adminRoutes from './routes/adminRoutes';
import roomRouter from './routes/roomRoutes';

const app = express();

const rawPort = process.env.PORT;
const PORT = rawPort ? parseInt(rawPort, 10) : 3000;

app.use(cors());
app.use(express.json());


app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/rooms', roomRouter);


app.listen(PORT, '0.0.0.0', () => {
  console.log(` Server running on port ${PORT}`);
});
