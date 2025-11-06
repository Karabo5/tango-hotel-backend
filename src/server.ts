import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

import './config/db';


import userRoutes from './routes/userRoutes';
import adminRoutes from './routes/adminRoutes';
import roomRouter from './routes/roomRoutes';
import paymentRoutes from "./routes/paymentRoutes";

import bookingRoutes from './routes/bookingRoutes';
import reviewRoutes from "./routes/reviewRoutes";

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

app.use(cors());
app.use(express.json());
app.use((req, _res, next) => {
  console.log(`➡️  ${req.method} ${req.url}`);
  next();
});

app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/rooms', roomRouter);
app.use('/api/bookings', bookingRoutes);
app.use("/api/bookings", paymentRoutes);
app.use("/api/reviews", reviewRoutes);


app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
