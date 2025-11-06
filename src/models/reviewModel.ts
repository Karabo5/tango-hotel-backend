import pool from '../config/db';
import { Review } from '../types/reviewTypes';

export const addReview = async (review: Review) => {
  const result = await pool.query(
    `INSERT INTO reviews (name, rating, experience)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [review.name, review.rating, review.experience]
  );
  return result.rows[0];
};

export const fetchAllReviews = async (): Promise<Review[]> => {
  const result = await pool.query(`SELECT * FROM reviews ORDER BY created_at DESC`);
  return result.rows;
};
