import { Router } from 'express';
import { addBooking, fetchBookings } from '../controllers/bookingController';

const router = Router();

router.post('/', addBooking);
router.get('/', fetchBookings);

export default router;
