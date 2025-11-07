"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchReviewsByRoom = exports.fetchAllReviews = exports.addReview = void 0;
const db_1 = __importDefault(require("../config/db"));
const addReview = async (review) => {
    const result = await db_1.default.query(`INSERT INTO reviews (name, rating, experience, room_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`, [review.name, review.rating, review.experience, review.room_id]);
    return result.rows[0];
};
exports.addReview = addReview;
const fetchAllReviews = async () => {
    const result = await db_1.default.query(`SELECT * FROM reviews ORDER BY created_at DESC`);
    return result.rows;
};
exports.fetchAllReviews = fetchAllReviews;
const fetchReviewsByRoom = async (room_id) => {
    const result = await db_1.default.query(`SELECT * FROM reviews WHERE room_id = $1 ORDER BY created_at DESC`, [room_id]);
    return result.rows;
};
exports.fetchReviewsByRoom = fetchReviewsByRoom;
