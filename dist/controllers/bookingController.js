"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBooking = exports.updateBooking = exports.fetchBookingsByEmail = exports.fetchBookings = exports.addBooking = void 0;
const bookingModel_1 = require("../models/bookingModel");
const db_1 = __importDefault(require("../config/db"));
// Add a new booking
const addBooking = async (req, res) => {
    try {
        const { room_id, full_name, phone, email, check_in, check_out } = req.body;
        if (!room_id || !full_name || !phone || !email || !check_in || !check_out) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const roomResult = await db_1.default.query("SELECT price, name AS room_name, image AS room_image FROM rooms WHERE id = $1", [room_id]);
        if (roomResult.rows.length === 0) {
            return res.status(404).json({ error: "Room not found" });
        }
        const { price: roomPrice, room_name, room_image } = roomResult.rows[0];
        const checkInDate = new Date(check_in);
        const checkOutDate = new Date(check_out);
        const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
        if (nights <= 0) {
            return res
                .status(400)
                .json({ error: "Check-out date must be after check-in date" });
        }
        const total_price = Number(roomPrice) * nights;
        const normalizedEmail = email.trim().toLowerCase();
        // Create booking using model
        const booking = await (0, bookingModel_1.createBooking)({
            room_id,
            room_name,
            room_image: room_image || null, // ensure null if missing
            full_name,
            phone,
            email: normalizedEmail,
            check_in,
            check_out,
            nights,
            total_price,
        });
        res.status(201).json({ message: "Booking created successfully", booking });
    }
    catch (error) {
        console.error("Error creating booking:", error);
        res.status(500).json({ error: "Failed to create booking" });
    }
};
exports.addBooking = addBooking;
// Fetch all bookings
const fetchBookings = async (_req, res) => {
    try {
        const bookings = await (0, bookingModel_1.getAllBookings)();
        res.status(200).json(bookings);
    }
    catch (error) {
        console.error("Error fetching bookings:", error);
        res.status(500).json({ error: "Failed to fetch bookings" });
    }
};
exports.fetchBookings = fetchBookings;
// Fetch bookings by email
const fetchBookingsByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        if (!email)
            return res.status(400).json({ error: "Email is required" });
        const result = await db_1.default.query(`SELECT b.*, r.name AS room_name, r.image AS room_image
       FROM bookings b
       LEFT JOIN rooms r ON b.room_id = r.id
       WHERE LOWER(b.email) = $1
       ORDER BY b.created_at DESC`, [email.trim().toLowerCase()]);
        if (result.rows.length === 0)
            return res.status(404).json({ message: "No bookings found" });
        res.status(200).json(result.rows);
    }
    catch (error) {
        console.error("Error fetching user bookings:", error);
        res.status(500).json({ error: "Failed to fetch user bookings" });
    }
};
exports.fetchBookingsByEmail = fetchBookingsByEmail;
// Update booking
const updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const { full_name, phone, check_in, check_out } = req.body;
        const result = await db_1.default.query(`UPDATE bookings
       SET full_name = COALESCE($1, full_name),
           phone = COALESCE($2, phone),
           check_in = COALESCE($3, check_in),
           check_out = COALESCE($4, check_out)
       WHERE id = $5
       RETURNING *`, [full_name, phone, check_in, check_out, id]);
        if (result.rowCount === 0)
            return res.status(404).json({ error: "Booking not found" });
        res
            .status(200)
            .json({
            message: "Booking updated successfully",
            booking: result.rows[0],
        });
    }
    catch (error) {
        console.error("Error updating booking:", error);
        res.status(500).json({ error: "Failed to update booking" });
    }
};
exports.updateBooking = updateBooking;
// Delete booking
const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db_1.default.query("DELETE FROM bookings WHERE id = $1 RETURNING *", [id]);
        if (result.rowCount === 0)
            return res.status(404).json({ error: "Booking not found" });
        res.status(200).json({ message: "Booking deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting booking:", error);
        res.status(500).json({ error: "Failed to delete booking" });
    }
};
exports.deleteBooking = deleteBooking;
