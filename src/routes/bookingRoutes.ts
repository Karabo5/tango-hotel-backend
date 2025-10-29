import { Router } from "express";
import {
  addBooking,
  fetchBookings,
  fetchBookingsByEmail,
  updateBooking,
  deleteBooking,
  getBookingStats,
} from "../controllers/bookingController";

const router = Router();

router.post("/", addBooking);
router.get("/", fetchBookings);
router.get("/user/:email", fetchBookingsByEmail);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);
router.get("/stats", getBookingStats);

export default router;
