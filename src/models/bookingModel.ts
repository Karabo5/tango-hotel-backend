import pool from "../config/db";
import { NewBooking, Booking } from "../types/bookingTypes";

export const createBooking = async (booking: NewBooking): Promise<Booking> => {
  const {
    room_id,
    room_name,
    room_image,
    full_name,
    phone,
    email,
    check_in,
    check_out,
    nights,
    total_price,
    payment_status = "unpaid",
    transaction_id = null,
    payer_email = null,
    amount_paid = null,
  } = booking;

  // ✅ FIX: added `nights` column to the INSERT column list (was missing before)
  const result = await pool.query(
    `
    INSERT INTO bookings 
      (room_id, room_name, room_image, full_name, phone, email, check_in, check_out, nights, total_price, payment_status, transaction_id, payer_email, amount_paid)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING *
    `,
    [
      room_id,
      room_name,
      room_image,
      full_name,
      phone,
      email,
      check_in,
      check_out,
      nights,
      total_price,
      payment_status,
      transaction_id,
      payer_email,
      amount_paid,
    ]
  );

  return result.rows[0];
};

export const getAllBookings = async (): Promise<Booking[]> => {
  const result = await pool.query("SELECT * FROM bookings ORDER BY created_at DESC;");
  return result.rows;
};
