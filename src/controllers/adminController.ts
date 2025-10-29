import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db";

const JWT_SECRET = process.env.JWT_SECRET;

export const registerAdmin = async (req: Request, res: Response) => {
  const { full_name, email, password } = req.body;

  if (!full_name || !email || !password) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }

  try {
    const existingAdmin = await pool.query(
      "SELECT * FROM admins WHERE email = $1",
      [email]
    );
    if (existingAdmin.rows.length > 0) {
      res.status(409).json({ error: "Email already registered" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO admins (full_name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email, created_at`,
      [full_name, email, hashedPassword]
    );

    res.status(201).json({
      message: "Admin registered successfully",
      admin: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Admin registration error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Login admin
export const loginAdmin = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  try {
    const result = await pool.query("SELECT * FROM admins WHERE email = $1", [
      email,
    ]);
    const admin = result.rows[0];
    if (!admin) {
      res.status(404).json({ error: "Admin not found" });
      return;
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      res.status(401).json({ error: "Invalid password" });
      return;
    }

    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET not set");
    }

    const token = jwt.sign(
      { adminId: admin.id, email: admin.email },
      JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      admin: {
        id: admin.id,
        full_name: admin.full_name,
        email: admin.email,
      },
    });
  } catch (err) {
    console.error("❌ Admin login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAdminProfile = async (
  req: Request & { admin?: { admin_id: number } },
  res: Response
) => {
  try {
    const adminId = req.admin?.admin_id;
    if (!adminId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const result = await pool.query(
      "SELECT full_name, email FROM admins WHERE id = $1",
      [adminId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Admin not found" });
    }

    res.status(200).json({ admin: result.rows[0] });
  } catch (err) {
    console.error(" Fetch admin profile error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
