import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import './config/db';
import userRoutes from './routes/userRoutes'
import roomRouter from './routes/roomRoutes';
import adminRoutes from './routes/adminRoutes';

const app = express();
const PORT = Number(process.env.PORT) || 3000;


app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/rooms', roomRouter);
app.use('/api/admin', adminRoutes);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
