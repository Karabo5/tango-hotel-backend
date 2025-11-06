import express from "express";
import { createReview, getReviews, getReviewsByRoom } from "../controllers/reviewController";

const router = express.Router();

router.post("/", createReview);
router.get("/", getReviews); 
router.get("/room/:roomId", getReviewsByRoom);

export default router;
