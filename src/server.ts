import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import './config/db';
import userRoutes from './routes/userRoutes'
import adminRoutes from './routes/adminRoutes';
import roomRouter from './routes/roomRoutes';



const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/rooms', roomRouter);
app.use('/api/admin', adminRoutes);


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});