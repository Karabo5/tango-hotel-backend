"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const userModel_1 = require("../models/userModel");
const router = (0, express_1.Router)();
// Auth routes
router.post("/register", userController_1.registerUser);
router.post("/login", userController_1.loginUser);
// ✅ Stats must be above :userId or it’ll never run
router.get("/stats", authMiddleware_1.verifyAdminToken, userController_1.getUserStats);
// ✅ Profile route (token-based)
router.get("/profile", authMiddleware_1.verifyUserToken, async (req, res) => {
    const userId = req.user?.userId;
    if (!userId)
        return res.status(400).json({ error: "Invalid or missing user ID in token" });
    try {
        const user = await (0, userModel_1.getUserById)(userId);
        if (!user)
            return res.status(404).json({ error: "User not found" });
        res.status(200).json({ user });
    }
    catch (err) {
        console.error("Error fetching profile:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});
// ✅ Get all users (admin only, optional)
router.get("/", authMiddleware_1.verifyAdminToken, userController_1.getAllUsers);
// ✅ Must come AFTER all fixed routes
router.get("/:userId", userController_1.getUserProfile);
router.put("/:userId", userController_1.editUserProfile);
router.delete("/:userId", userController_1.removeUserProfile);
exports.default = router;
