"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsers = exports.getUserStats = exports.editUserProfile = exports.removeUserProfile = exports.getUserProfile = exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = __importDefault(require("../config/db"));
const userModel_1 = require("../models/userModel");
const JWT_SECRET = process.env.JWT_SECRET;
// ✅ REGISTER USER
const registerUser = async (req, res) => {
    const { firstname, lastname, email, password, contact } = req.body;
    if (!firstname || !lastname || !email || !password || !contact) {
        res.status(400).json({ error: "All fields are required" });
        return;
    }
    try {
        const existingUser = await (0, userModel_1.findUserByEmail)(email);
        if (existingUser) {
            res.status(409).json({ error: "Email already registered" });
            return;
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const newUser = await (0, userModel_1.createUser)(firstname, lastname, email, hashedPassword, contact);
        res.status(201).json({ message: "User registered successfully", user: newUser });
    }
    catch (err) {
        console.error("Registration error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.registerUser = registerUser;
// ✅ LOGIN USER
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400).json({ error: "Email and password are required" });
        return;
    }
    try {
        const user = await (0, userModel_1.findUserByEmail)(email);
        if (!user) {
            res.status(404).json({ error: "User not found" });
            return;
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ error: "Invalid credentials" });
            return;
        }
        if (!JWT_SECRET)
            throw new Error("Missing JWT_SECRET");
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
            expiresIn: "1h",
        });
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                contact: user.contact,
            },
        });
    }
    catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.loginUser = loginUser;
// ✅ FIXED PROFILE FETCH
const getUserProfile = async (req, res) => {
    try {
        const userId = req.user?.userId ??
            (req.params.userId ? Number(req.params.userId) : undefined);
        if (!userId || isNaN(userId)) {
            console.warn("Invalid or missing user ID", { reqUser: req.user, params: req.params });
            return res.status(400).json({ error: "Invalid or missing user ID" });
        }
        const user = await (0, userModel_1.getUserById)(userId);
        if (!user)
            return res.status(404).json({ error: "User not found" });
        res.status(200).json({ user });
    }
    catch (err) {
        console.error("Error fetching user profile:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.getUserProfile = getUserProfile;
// ✅ DELETE USER
const removeUserProfile = async (req, res) => {
    const id = Number(req.params.userId);
    try {
        const deleted = await (0, userModel_1.deleteUser)(id);
        if (!deleted)
            return res.status(404).json({ error: "User not found" });
        res.status(200).json({ message: "User deleted successfully" });
    }
    catch (err) {
        console.error("Error deleting user:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.removeUserProfile = removeUserProfile;
// ✅ EDIT USER
const editUserProfile = async (req, res) => {
    const id = Number(req.params.userId);
    const { firstname, lastname, email, password, contact } = req.body;
    try {
        const updatedUser = await (0, userModel_1.updateUserProfile)(id, {
            firstname,
            lastname,
            email,
            password,
            contact,
        });
        if (!updatedUser)
            return res.status(404).json({ error: "User not found" });
        res.status(200).json({ message: "Profile updated", user: updatedUser });
    }
    catch (err) {
        console.error("Error updating profile:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.editUserProfile = editUserProfile;
// ✅ STATS — users per day, week, and month
const getUserStats = async (_req, res) => {
    try {
        const { rows } = await db_1.default.query("SELECT created_at FROM users ORDER BY created_at ASC");
        const users = rows;
        const totalUsers = users.length;
        const now = new Date();
        // Helpers
        const formatDate = (date) => date.toISOString().split("T")[0];
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        // Daily, Weekly, Monthly counters
        const dailyCount = {};
        const weeklyCount = {};
        const monthlyCount = {};
        users.forEach((row) => {
            const createdAt = new Date(row.created_at);
            const day = formatDate(createdAt);
            const weekKey = `W${getWeek(createdAt)}-${createdAt.getFullYear()}`;
            const monthKey = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, "0")}`;
            dailyCount[day] = (dailyCount[day] || 0) + 1;
            weeklyCount[weekKey] = (weeklyCount[weekKey] || 0) + 1;
            monthlyCount[monthKey] = (monthlyCount[monthKey] || 0) + 1;
        });
        res.status(200).json({
            totalUsers,
            daily: Object.entries(dailyCount).map(([date, count]) => ({ date, count })),
            weekly: Object.entries(weeklyCount).map(([week, count]) => ({ week, count })),
            monthly: Object.entries(monthlyCount).map(([month, count]) => ({ month, count })),
        });
    }
    catch (error) {
        console.error("Error fetching user stats:", error);
        res.status(500).json({ error: "Failed to fetch user stats" });
    }
};
exports.getUserStats = getUserStats;
// ✅ Utility to get ISO week number
function getWeek(date) {
    const firstJan = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date.getTime() - firstJan.getTime()) / (24 * 60 * 60 * 1000));
    return Math.ceil((days + firstJan.getDay() + 1) / 7);
}
// ✅ GET ALL USERS
const getAllUsers = async (_req, res) => {
    try {
        const result = await db_1.default.query("SELECT id, firstname, lastname, email, contact, created_at FROM users ORDER BY created_at DESC");
        res.status(200).json({ users: result.rows });
    }
    catch (error) {
        console.error("Error fetching all users:", error);
        res.status(500).json({ error: "Failed to fetch users" });
    }
};
exports.getAllUsers = getAllUsers;
