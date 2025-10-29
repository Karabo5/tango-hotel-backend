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
        const request = new checkout_server_sdk_1.default.orders.OrdersGetRequest(orderID);
        const response = await paypalClient_1.default.execute(request);
        if (response.result.status === "COMPLETED") {
            const transaction = response.result;
            const newBooking = await (0, bookingModel_1.createBooking)({
                ...bookingData,
                payment_status: "paid",
                transaction_id: transaction.id,
                payer_email: transaction.payer.email_address,
                amount_paid: transaction.purchase_units[0].amount.value,
            });
            return res.status(200).json({ success: true, booking: newBooking });
        }
        else {
            return res.status(400).json({ success: false, message: "Payment not completed" });
        }
    }
    catch (err) {
        console.error("Payment verification error:", err);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};
exports.verifyPayment = verifyPayment;
