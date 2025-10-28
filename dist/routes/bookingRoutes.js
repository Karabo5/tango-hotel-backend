"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bookingController_1 = require("../controllers/bookingController");
const router = (0, express_1.Router)();
router.post("/", bookingController_1.addBooking);
router.get("/", bookingController_1.fetchBookings);
router.get("/user/:email", bookingController_1.fetchBookingsByEmail);
exports.default = router;
