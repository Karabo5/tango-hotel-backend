"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBookings = exports.createBooking = void 0;
const db_1 = __importDefault(require("../config/db"));
const createBooking = async (booking) => {
    const { room_id, room_name, room_image, full_name, phone, email, check_in, check_out, nights, total_price, payment_status = "unpaid", transaction_id = null, payer_email = null, amount_paid = null, } = booking;
    // ✅ FIX: added `nights` column to the INSERT column list (was missing before)
    const result = await db_1.default.query(`
    INSERT INTO bookings 
      (room_id, room_name, room_image, full_name, phone, email, check_in, check_out, nights, total_price, payment_status, transaction_id, payer_email, amount_paid)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING *
    `, [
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
    ]);
    return result.rows[0];
};
exports.createBooking = createBooking;
const getAllBookings = async () => {
    const result = await db_1.default.query("SELECT * FROM bookings ORDER BY created_at DESC;");
    return result.rows;
};
exports.getAllBookings = getAllBookings;
