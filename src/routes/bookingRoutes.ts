import { Router } from "express";
import {
  addBooking,
  fetchBookings,
  fetchBookingsByEmail,
  updateBooking,
  deleteBooking,
} from "../controllers/bookingController";

const router = Router();

router.post("/", addBooking);            
router.get("/", fetchBookings);           
router.get("/user/:email", fetchBookingsByEmail); 
router.put("/:id", updateBooking);         
router.delete("/:id", deleteBooking);      

export default router;
