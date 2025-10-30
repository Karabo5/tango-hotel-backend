import { Request, Response } from "express";
import client from "../services/paypalClient";
import checkoutNodeJssdk from "@paypal/checkout-server-sdk";
import { updateBookingPayment } from "../models/bookingModel";
import { createPayment } from "../models/paymentModel";

export const verifyPayment = async (req: Request, res: Response) => {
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
    const request = new checkoutNodeJssdk.orders.OrdersGetRequest(orderID);
    const response = await client.execute(request);

    if (response.result.status === "COMPLETED") {
      const transaction = response.result;
      const transactionId = transaction.id;
      const payerEmail = transaction.payer.email_address;
      const amount = parseFloat(transaction.purchase_units[0].amount.value);

      console.log("💳 Transaction verified:", transactionId);

      // ✅ 1. Update booking status
      const updatedBooking = await updateBookingPayment(
        bookingData.id,
        "paid",
        transactionId,
        payerEmail,
        amount // <-- keep as number
      );

      // ✅ 2. Record payment in DB
      const paymentRecord = await createPayment({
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
  } catch (error) {
    console.error("❌ PayPal verification error:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
