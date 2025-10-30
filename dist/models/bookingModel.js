"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBookings = exports.updateBookingPayment = exports.createBooking = void 0;
const db_1 = __importDefault(require("../config/db"));
const createBooking = async (booking) => {
    const { room_id, room_name, room_image, full_name, phone, email, check_in, check_out, total_price, payment_status = "unpaid", transaction_id = null, payer_email = null, amount_paid = null, } = booking;
    const result = await db_1.default.query(`
    INSERT INTO bookings 
      (room_id, room_name, room_image, full_name, phone, email, check_in, check_out, total_price, payment_status, transaction_id, payer_email, amount_paid)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    RETURNING *;
    `, [
        room_id,
        room_name,
        room_image,
        full_name,
        phone,
        email,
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
const updateBookingPayment = async (bookingId, payment_status, transaction_id, payer_email, amount_paid) => {
    const result = await db_1.default.query(`
    UPDATE bookings
    SET payment_status = $1,
        transaction_id = $2,
        payer_email = $3,
        amount_paid = $4
    WHERE id = $5
    RETURNING *;
    `, [payment_status, transaction_id, payer_email, amount_paid, bookingId]);
    return result.rows[0];
};
exports.updateBookingPayment = updateBookingPayment;
const getAllBookings = async () => {
    const result = await db_1.default.query("SELECT * FROM bookings ORDER BY created_at DESC;");
    return result.rows;
};
exports.getAllBookings = getAllBookings;
