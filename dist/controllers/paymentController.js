"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyPayment = void 0;
const paypalClient_1 = __importDefault(require("../services/paypalClient"));
const checkout_server_sdk_1 = __importDefault(require("@paypal/checkout-server-sdk"));
const bookingModel_1 = require("../models/bookingModel");
const verifyPayment = async (req, res) => {
    const { orderID, bookingData } = req.body;
    try {
        // 🔍 Log incoming data
        console.log("🔁 Incoming bookingData:", bookingData);
        console.log("🧾 Booking ID:", bookingData?.id);
        if (!bookingData?.id) {
            return res.status(400).json({ success: false, message: "Missing booking ID" });
        }
        const request = new checkout_server_sdk_1.default.orders.OrdersGetRequest(orderID);
        const response = await paypalClient_1.default.execute(request);
        if (response.result.status === "COMPLETED") {
            const transaction = response.result;
            // 🔍 Log PayPal transaction details
            console.log("💳 Transaction ID:", transaction.id);
            console.log("📧 Payer Email:", transaction.payer.email_address);
            console.log("💰 Amount Paid:", transaction.purchase_units[0].amount.value);
            const updatedBooking = await (0, bookingModel_1.updateBookingPayment)(bookingData.id, "paid", transaction.id, transaction.payer.email_address, transaction.purchase_units[0].amount.value);
            console.log("✅ Booking updated:", updatedBooking);
            return res.status(200).json({ success: true, booking: updatedBooking });
        }
        else {
            return res.status(400).json({ success: false, message: "Payment not completed" });
        }
    }
    catch (err) {
        console.error("❌ Payment verification error:", err);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};
exports.verifyPayment = verifyPayment;
