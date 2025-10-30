"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const userModel_1 = require("../models/userModel");
const router = (0, express_1.Router)();
router.post('/register', userController_1.registerUser);
router.post('/login', userController_1.loginUser);
router.get('/profile', authMiddleware_1.verifyUserToken, async (req, res) => {
    const userId = req.user?.userId;
    if (!userId || typeof userId !== 'number' || isNaN(userId)) {
        console.error('Invalid userId in token:', req.user);
        return res.status(400).json({ error: 'Invalid or missing user ID in token' });
    }
    try {
        const user = await (0, userModel_1.getUserById)(userId);
        if (!user)
            return res.status(404).json({ error: 'User not found' });
        res.status(200).json({ user });
    }
    catch (err) {
        console.error('Error fetching profile:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/stats', authMiddleware_1.verifyAdminToken, userController_1.getUserStats);
router.get('/', userController_1.getAllUsers);
router.get('/:userId', userController_1.getUserProfile);
router.put('/:userId', userController_1.editUserProfile);
router.delete('/:userId', userController_1.removeUserProfile);
console.log('Incoming path:', decodeURIComponent(router.stack?.[0]?.route?.path || ''));
exports.default = router;
