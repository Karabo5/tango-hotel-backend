import pool from '../config/db';
import { Review } from '../types/reviewTypes';

export const addReview = async (review: Review) => {
  const result = await pool.query(
    `INSERT INTO reviews (name, rating, experience, room_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [review.name, review.rating, review.experience, review.room_id]
  );
  return result.rows[0];
};

export const fetchAllReviews = async (): Promise<Review[]> => {
  const result = await pool.query(`SELECT * FROM reviews ORDER BY created_at DESC`);
  return result.rows;
};

export const fetchReviewsByRoom = async (room_id: number): Promise<Review[]> => {
  const result = await pool.query(
    `SELECT * FROM reviews WHERE room_id = $1 ORDER BY created_at DESC`,
    [room_id]
  );
  return result.rows;
};
