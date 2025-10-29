import { Request, Response } from "express";
import client from "../services/paypalClient";
import checkoutNodeJssdk from "@paypal/checkout-server-sdk";
import { createBooking } from "../models/bookingModel";


export const verifyPayment = async (req: Request, res: Response) => {
  const { orderID, bookingData } = req.body;

  try {
    const request = new checkoutNodeJssdk.orders.OrdersGetRequest(orderID);
    const response = await client.execute(request);

    if (response.result.status === "COMPLETED") {
      const transaction = response.result;

     const newBooking = await createBooking({
    ...bookingData,
    payment_status: "paid",
    transaction_id: transaction.id,
    payer_email: transaction.payer.email_address,
    amount_paid: transaction.purchase_units[0].amount.value,
    });


      return res.status(200).json({ success: true, booking: newBooking });
    } else {
      return res.status(400).json({ success: false, message: "Payment not completed" });
    }
  } catch (err) {
    console.error("Payment verification error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
