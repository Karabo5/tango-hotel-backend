import { Request, Response } from "express";
import client from "../services/paypalClient";
import checkoutNodeJssdk from "@paypal/checkout-server-sdk";
import { updateBookingPayment } from "../models/bookingModel";

export const verifyPayment = async (req: Request, res: Response) => {
  const { orderID, bookingData } = req.body;

  try {
    // 🔍 Log incoming data
    console.log("🔁 Incoming bookingData:", bookingData);
    console.log("🧾 Booking ID:", bookingData?.id);

    if (!bookingData?.id) {
      return res.status(400).json({ success: false, message: "Missing booking ID" });
    }

    const request = new checkoutNodeJssdk.orders.OrdersGetRequest(orderID);
    const response = await client.execute(request);

    if (response.result.status === "COMPLETED") {
      const transaction = response.result;

      // 🔍 Log PayPal transaction details
      console.log("💳 Transaction ID:", transaction.id);
      console.log("📧 Payer Email:", transaction.payer.email_address);
      console.log("💰 Amount Paid:", transaction.purchase_units[0].amount.value);

      const updatedBooking = await updateBookingPayment(
        bookingData.id,
        "paid",
        transaction.id,
        transaction.payer.email_address,
        transaction.purchase_units[0].amount.value
      );

      console.log("✅ Booking updated:", updatedBooking);

      return res.status(200).json({ success: true, booking: updatedBooking });
    } else {
      return res.status(400).json({ success: false, message: "Payment not completed" });
    }
  } catch (err) {
    console.error("❌ Payment verification error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
