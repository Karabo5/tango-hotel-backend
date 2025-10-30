import pool from "../config/db";

export interface Payment {
  id?: string;
  booking_id: string;
  transaction_id: string;
  payer_email: string;
  amount: number;
  status: string;
  created_at?: Date;
}

export const createPayment = async (payment: Payment) => {
  const { booking_id, transaction_id, payer_email, amount, status } = payment;

  const result = await pool.query(
    `INSERT INTO payments (booking_id, transaction_id, payer_email, amount, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [booking_id, transaction_id, payer_email, amount, status]
  );

  return result.rows[0];
};
