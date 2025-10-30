"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPayment = void 0;
const db_1 = __importDefault(require("../config/db"));
const createPayment = async (payment) => {
    const { booking_id, transaction_id, payer_email, amount, status } = payment;
    const result = await db_1.default.query(`INSERT INTO payments (booking_id, transaction_id, payer_email, amount, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`, [booking_id, transaction_id, payer_email, amount, status]);
    return result.rows[0];
};
exports.createPayment = createPayment;
