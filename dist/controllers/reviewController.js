"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReviewsByRoom = exports.getReviews = exports.createReview = void 0;
const reviewModel_1 = require("../models/reviewModel");
const createReview = async (req, res) => {
    const { name, rating, experience, room_id } = req.body;
    if (!name || !rating || !experience || !room_id) {
        return res.status(400).json({ error: "All fields are required" });
    }
    try {
        const newReview = await (0, reviewModel_1.addReview)({ name, rating, experience, room_id });
        res.status(201).json({
            message: "Review added successfully",
            review: newReview,
        });
    }
    catch (error) {
        console.error("Error adding review:", error);
        res.status(500).json({ error: "Failed to add review" });
    }
};
exports.createReview = createReview;
const getReviews = async (_req, res) => {
    try {
        const reviews = await (0, reviewModel_1.fetchAllReviews)();
        res.status(200).json(reviews);
    }
    catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).json({ error: "Failed to fetch reviews" });
    }
};
exports.getReviews = getReviews;
const getReviewsByRoom = async (req, res) => {
    const { roomId } = req.params;
    try {
        const reviews = await (0, reviewModel_1.fetchReviewsByRoom)(Number(roomId));
        res.status(200).json(reviews);
    }
    catch (error) {
        console.error("Error fetching room reviews:", error);
        res.status(500).json({ error: "Failed to fetch reviews for this room" });
    }
};
exports.getReviewsByRoom = getReviewsByRoom;
