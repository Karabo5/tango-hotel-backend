import { Request, Response } from "express";
import { addReview, fetchAllReviews, fetchReviewsByRoom } from "../models/reviewModel";

export const createReview = async (req: Request, res: Response) => {
  const { name, rating, experience, room_id } = req.body;

  if (!name || !rating || !experience || !room_id) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const newReview = await addReview({ name, rating, experience, room_id });
    res.status(201).json({
      message: "Review added successfully",
      review: newReview,
    });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({ error: "Failed to add review" });
  }
};

export const getReviews = async (_req: Request, res: Response) => {
  try {
    const reviews = await fetchAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const getReviewsByRoom = async (req: Request, res: Response) => {
  const { roomId } = req.params;

  try {
    const reviews = await fetchReviewsByRoom(Number(roomId));
    res.status(200).json(reviews);
  } catch (error) {
    console.error("Error fetching room reviews:", error);
    res.status(500).json({ error: "Failed to fetch reviews for this room" });
  }
};