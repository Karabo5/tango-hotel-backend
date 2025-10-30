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
const registerUser = async (req, res) => {
    const { firstname, lastname, email, password, contact } = req.body;
    if (!firstname || !lastname || !email || !password || !contact) {
        res.status(400).json({ error: "All fields are required" });
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const contactRegex = /^\d{10,15}$/;
    if (!emailRegex.test(email)) {
        res.status(400).json({ error: "Invalid email format" });
        return;
    }
    if (!passwordRegex.test(password)) {
        res.status(400).json({
            error: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
        });
        return;
    }
    if (!contactRegex.test(contact)) {
        res.status(400).json({
            error: "Contact number must contain only digits (10–15 characters)",
        });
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
        res.status(201).json({
            message: "User registered successfully",
            user: newUser,
        });
    }
    catch (err) {
        console.error("Registration error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400).json({ error: "Email and password are required" });
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        res.status(400).json({ error: "Invalid email format" });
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
            res.status(401).json({ error: "Invalid password" });
            return;
        }
        if (!JWT_SECRET) {
            throw new Error("JWT_SECRET environment variable is not set.");
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                firstName: user.firstname,
                lastName: user.lastname,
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
const getUserProfile = async (req, res) => {
    try {
        // use JWT payload first, fallback to route param
        const userId = req.user?.userId ?? Number(req.params.userId);
        if (!userId || isNaN(userId)) {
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
const getUserStats = async (_req, res) => {
    try {
        const result = await db_1.default.query("SELECT created_at FROM users ORDER BY created_at ASC");
        const users = result.rows;
        if (users.length === 0) {
            return res.status(200).json({
                totalUsers: 0,
                weekly: [
                    { day: "Sun", guests: 0 },
                    { day: "Mon", guests: 0 },
                    { day: "Tue", guests: 0 },
                    { day: "Wed", guests: 0 },
                    { day: "Thu", guests: 0 },
                    { day: "Fri", guests: 0 },
                    { day: "Sat", guests: 0 },
                ],
            });
        }
        const totalUsers = users.length;
        const now = new Date();
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const counts = {};
        days.forEach((d) => (counts[d] = 0));
        users.forEach((row) => {
            const createdAt = new Date(row.created_at);
            if (createdAt >= startOfWeek) {
                const day = createdAt.toLocaleString("en-US", { weekday: "short" });
                counts[day] = (counts[day] || 0) + 1;
            }
        });
        const weekly = days.map((day) => ({
            day,
            guests: counts[day],
        }));
        res.status(200).json({
            totalUsers,
            weekly,
        });
    }
    catch (error) {
        console.error("Error fetching user stats:", error);
        res.status(500).json({ error: "Failed to fetch user stats" });
    }
};
exports.getUserStats = getUserStats;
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
