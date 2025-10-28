import { Router } from "express";
import {
  addBooking,
  fetchBookings,
  fetchBookingsByEmail,
} from "../controllers/bookingController";

const router = Router();

router.post("/", addBooking);
router.get("/", fetchBookings);

router.get("/user/:email", fetchBookingsByEmail);

export default router;
