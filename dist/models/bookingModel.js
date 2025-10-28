"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBookingsByEmail = exports.getAllBookings = exports.createBooking = void 0;
const db_1 = __importDefault(require("../config/db"));
const createBooking = async (booking) => {
    const { room_id, full_name, phone, email, check_in, check_out, total_price } = booking;
    const result = await db_1.default.query(`INSERT INTO bookings (room_id, full_name, phone, email, check_in, check_out, total_price)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`, [room_id, full_name, phone, email, check_in, check_out, total_price]);
    return result.rows[0];
};
exports.createBooking = createBooking;
const getAllBookings = async () => {
    const result = await db_1.default.query("SELECT * FROM bookings ORDER BY created_at DESC;");
    return result.rows;
};
exports.getAllBookings = getAllBookings;
const getBookingsByEmail = async (email) => {
    const normalizedEmail = email.trim().toLowerCase();
    const result = await db_1.default.query("SELECT * FROM bookings WHERE email = $1 ORDER BY created_at DESC;", [normalizedEmail]);
    return result.rows;
};
exports.getBookingsByEmail = getBookingsByEmail;
