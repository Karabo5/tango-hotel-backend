"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBookings = exports.getBookingById = exports.updateBookingPayment = exports.createBooking = void 0;
const db_1 = __importDefault(require("../config/db"));
const createBooking = async (booking) => {
    const { room_id, room_name, room_image, full_name, email, phone, check_in, check_out, total_price, payment_status = "unpaid", transaction_id = null, payer_email = null, amount_paid = null, } = booking;
    const result = await db_1.default.query(`INSERT INTO bookings 
      (room_id, room_name, room_image, full_name, email, phone, check_in, check_out, total_price, payment_status, transaction_id, payer_email, amount_paid)
     VALUES 
      ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING *`, [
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
    ]);
    return result.rows[0];
};
exports.createBooking = createBooking;
const updateBookingPayment = async (bookingId, status, transactionId, payerEmail, amount) => {
    const result = await db_1.default.query(`UPDATE bookings
     SET payment_status = $2,
         transaction_id = $3,
         payer_email = $4,
         amount_paid = $5
     WHERE id = $1
     RETURNING *`, [bookingId, status, transactionId, payerEmail, amount]);
    return result.rows[0];
};
exports.updateBookingPayment = updateBookingPayment;
const getBookingById = async (id) => {
    const result = await db_1.default.query(`SELECT * FROM bookings WHERE id = $1`, [id]);
    return result.rows[0];
};
exports.getBookingById = getBookingById;
const getAllBookings = async () => {
    const result = await db_1.default.query(`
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
exports.getAllBookings = getAllBookings;
