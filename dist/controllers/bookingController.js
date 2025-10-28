"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchBookingsByEmail = exports.fetchBookings = exports.addBooking = void 0;
const bookingModel_1 = require("../models/bookingModel");
const db_1 = __importDefault(require("../config/db"));
const addBooking = async (req, res) => {
    try {
        const { room_id, room_name, full_name, phone, email, check_in, check_out } = req.body;
        if (!room_id ||
            !room_name ||
            !full_name ||
            !phone ||
            !email ||
            !check_in ||
            !check_out) {
            return res.status(400).json({ error: "All fields are required" });
        }
        // Check if room exists
        const roomResult = await db_1.default.query("SELECT price, name AS room_name, room_number FROM rooms WHERE id = $1", [room_id]);
        if (roomResult.rows.length === 0) {
            return res.status(404).json({ error: "Room not found" });
        }
        const roomPrice = Number(roomResult.rows[0].price);
        const checkInDate = new Date(check_in);
        const checkOutDate = new Date(check_out);
        const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
        if (nights <= 0) {
            return res
                .status(400)
                .json({ error: "Check-out date must be after check-in date" });
        }
        const total_price = roomPrice * nights;
        const normalizedEmail = email.trim().toLowerCase();
        // Save booking with room name
        const booking = await (0, bookingModel_1.createBooking)({
            room_id,
            room_name: roomResult.rows[0].room_name, // ensure the room_name is stored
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
        res
            .status(500)
            .json({ error: error.message || "Failed to create booking" });
    }
};
exports.addBooking = addBooking;
const fetchBookings = async (req, res) => {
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
// Updated: fetch bookings by email with room info
const fetchBookingsByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        if (!email) {
            return res.status(400).json({ error: "Email is required" });
        }
        const normalizedEmail = email.trim().toLowerCase();
        console.log("Fetching bookings for email:", normalizedEmail);
        const result = await db_1.default.query(`
      SELECT 
        b.*,
        r.name AS room_name,
        r.room_number
      FROM 
        bookings b
      LEFT JOIN 
        rooms r
      ON 
        b.room_id = r.id
      WHERE 
        LOWER(b.email) = $1
      ORDER BY 
        b.created_at DESC
      `, [normalizedEmail]);
        if (result.rows.length === 0) {
            return res
                .status(404)
                .json({ message: "No bookings found for this user" });
        }
        res.status(200).json(result.rows);
    }
    catch (error) {
        console.error("Error fetching bookings by email:", error);
        res.status(500).json({ error: "Failed to fetch user bookings" });
    }
};
exports.fetchBookingsByEmail = fetchBookingsByEmail;
