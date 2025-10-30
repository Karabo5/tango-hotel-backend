import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db";
import {
  findUserByEmail,
  createUser,
  getUserById,
  deleteUser,
  updateUserProfile,
} from "../models/userModel";
import { NewUser } from "../types/userTypes";

// ✅ Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        email: string;
      };
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET;

// ✅ REGISTER USER
export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { firstname, lastname, email, password, contact }: NewUser = req.body;

  if (!firstname || !lastname || !email || !password || !contact) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }

  try {
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      res.status(409).json({ error: "Email already registered" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await createUser(firstname, lastname, email, hashedPassword, contact);

    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ LOGIN USER
export const loginUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  try {
    const user = await findUserByEmail(email);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    if (!JWT_SECRET) throw new Error("Missing JWT_SECRET");

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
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
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ FIXED PROFILE FETCH
export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const userId =
      req.user?.userId ??
      (req.params.userId ? Number(req.params.userId) : undefined);

    if (!userId || isNaN(userId)) {
      console.warn("Invalid or missing user ID", { reqUser: req.user, params: req.params });
      return res.status(400).json({ error: "Invalid or missing user ID" });
    }

    const user = await getUserById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    res.status(200).json({ user });
  } catch (err) {
    console.error("Error fetching user profile:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ DELETE USER
export const removeUserProfile = async (req: Request, res: Response) => {
  const id = Number(req.params.userId);
  try {
    const deleted = await deleteUser(id);
    if (!deleted) return res.status(404).json({ error: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ EDIT USER
export const editUserProfile = async (req: Request, res: Response) => {
  const id = Number(req.params.userId);
  const { firstname, lastname, email, password, contact } = req.body;

  try {
    const updatedUser = await updateUserProfile(id, {
      firstname,
      lastname,
      email,
      password,
      contact,
    });

    if (!updatedUser) return res.status(404).json({ error: "User not found" });

    res.status(200).json({ message: "Profile updated", user: updatedUser });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ STATS — users per day, week, and month
export const getUserStats = async (_req: Request, res: Response) => {
  try {
    const { rows } = await db.query("SELECT created_at FROM users ORDER BY created_at ASC");

    const users = rows;
    const totalUsers = users.length;
    const now = new Date();

    // Helpers
    const formatDate = (date: Date) => date.toISOString().split("T")[0];
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Daily, Weekly, Monthly counters
    const dailyCount: Record<string, number> = {};
    const weeklyCount: Record<string, number> = {};
    const monthlyCount: Record<string, number> = {};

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
  } catch (error) {
    console.error("Error fetching user stats:", error);
    res.status(500).json({ error: "Failed to fetch user stats" });
  }
};

// ✅ Utility to get ISO week number
function getWeek(date: Date) {
  const firstJan = new Date(date.getFullYear(), 0, 1);
  const days = Math.floor((date.getTime() - firstJan.getTime()) / (24 * 60 * 60 * 1000));
  return Math.ceil((days + firstJan.getDay() + 1) / 7);
}

// ✅ GET ALL USERS
export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const result = await db.query(
      "SELECT id, firstname, lastname, email, contact, created_at FROM users ORDER BY created_at DESC"
    );
    res.status(200).json({ users: result.rows });
  } catch (error) {
    console.error("Error fetching all users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};
