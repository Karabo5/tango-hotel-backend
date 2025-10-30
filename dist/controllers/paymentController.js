"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyPayment = void 0;
const paypalClient_1 = __importDefault(require("../services/paypalClient"));
const checkout_server_sdk_1 = __importDefault(require("@paypal/checkout-server-sdk"));
const bookingModel_1 = require("../models/bookingModel");
const paymentModel_1 = require("../models/paymentModel");
const verifyPayment = async (req, res) => {
    const { orderID, bookingData } = req.body;
    try {
        console.log("🔁 Incoming bookingData:", bookingData);
        // ✅ Validate booking data
        if (!bookingData) {
            return res.status(400).json({ success: false, message: "Missing booking data" });
        }
        if (!bookingData.id) {
            return res.status(400).json({ success: false, message: "Missing booking ID" });
        }
        // ✅ Verify payment via PayPal SDK
        const request = new checkout_server_sdk_1.default.orders.OrdersGetRequest(orderID);
        const response = await paypalClient_1.default.execute(request);
        if (response.result.status === "COMPLETED") {
            const transaction = response.result;
            const transactionId = transaction.id;
            const payerEmail = transaction.payer.email_address;
            const amount = parseFloat(transaction.purchase_units[0].amount.value);
            console.log("💳 Transaction verified:", transactionId);
            // ✅ 1. Update booking status
            const updatedBooking = await (0, bookingModel_1.updateBookingPayment)(bookingData.id, "paid", transactionId, payerEmail, amount // <-- keep as number
            );
            // ✅ 2. Record payment in DB
            const paymentRecord = await (0, paymentModel_1.createPayment)({
                booking_id: bookingData.id,
                transaction_id: transactionId,
                payer_email: payerEmail,
                amount, // <-- keep as number
                status: "completed",
            });
            console.log("✅ Payment recorded:", paymentRecord);
            return res.status(200).json({
                success: true,
                message: "Payment verified successfully",
                booking: updatedBooking,
                payment: paymentRecord,
            });
        }
        return res.status(400).json({ success: false, message: "Payment not completed" });
    }
    catch (error) {
        console.error("❌ PayPal verification error:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
exports.verifyPayment = verifyPayment;
