import pool from "../config/db";

export interface Booking {
  id?: string;
  room_id: number;
  room_name?: string;
  room_image?: string | null;
  full_name: string;
  email: string;
  phone: string;
  check_in: Date;
  check_out: Date;
  total_price: number;
  payment_status?: string;
  transaction_id?: string | null;
  payer_email?: string | null;
  amount_paid?: number | null;
  created_at?: Date;
  nights?: number; 
}

export const createBooking = async (booking: Booking) => {
  const {
    room_id,
    room_name,
    room_image,
    full_name,
    email,
    phone,
    check_in,
    check_out,
    total_price,
    payment_status = "unpaid",
    transaction_id = null,
    payer_email = null,
    amount_paid = null,
  } = booking;

  const result = await pool.query(
    `INSERT INTO bookings 
      (room_id, room_name, room_image, full_name, email, phone, check_in, check_out, total_price, payment_status, transaction_id, payer_email, amount_paid)
     VALUES 
      ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING *`,
    [
      room_id,
      room_name,
      room_image,
      full_name,
      email,
      phone,
      check_in,
      check_out,
      total_price,
      payment_status,
      transaction_id,
      payer_email,
      amount_paid,
    ]
  );

  return result.rows[0];
};

export const updateBookingPayment = async (
  bookingId: string,
  status: string,
  transactionId: string,
  payerEmail: string,
  amount: number
) => {
  const result = await pool.query(
    `UPDATE bookings
     SET payment_status = $2,
         transaction_id = $3,
         payer_email = $4,
         amount_paid = $5
     WHERE id = $1
     RETURNING *`,
    [bookingId, status, transactionId, payerEmail, amount]
  );

  return result.rows[0];
};

export const getBookingById = async (id: string) => {
  const result = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [id]);
  return result.rows[0];
};

export const getAllBookings = async () => {
  const result = await pool.query(`
    SELECT 
      b.*, 
      CASE 
        WHEN LOWER(p.status) IN ('paid', 'completed') THEN 'paid'
        ELSE 'pending'
      END AS payment_status,
      p.amount AS payment_amount,
      p.payer_email,
      p.transaction_id
    FROM bookings b
    LEFT JOIN payments p ON b.id = p.booking_id
    ORDER BY b.created_at DESC
  `);

  return result.rows;
};

