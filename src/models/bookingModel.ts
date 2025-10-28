import pool from "../config/db";
import { NewBooking, Booking } from "../types/bookingTypes";

export const createBooking = async (booking: NewBooking) => {
  const { room_id, full_name, phone, email, check_in, check_out, total_price } =
    booking;

  const result = await pool.query(
    `INSERT INTO bookings (room_id, full_name, phone, email, check_in, check_out, total_price)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [room_id, full_name, phone, email, check_in, check_out, total_price]
  );

  return result.rows[0];
};

export const getAllBookings = async (): Promise<Booking[]> => {
  const result = await pool.query(
    "SELECT * FROM bookings ORDER BY created_at DESC;"
  );
  return result.rows;
};

export const getBookingsByEmail = async (email: string): Promise<Booking[]> => {
  const normalizedEmail = email.trim().toLowerCase();
  const result = await pool.query(
    "SELECT * FROM bookings WHERE email = $1 ORDER BY created_at DESC;",
    [normalizedEmail]
  );
  return result.rows;
};
