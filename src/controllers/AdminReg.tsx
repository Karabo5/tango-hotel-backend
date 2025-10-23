import { Request, Response } from 'express';
import pool from '../config/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';
const SALT_ROUNDS = 10;

export const registerAdmin = async (req: Request, res: Response) => {
  try {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message: 'Password must be at least 6 characters and contain letters and numbers',
      });
    }

    const existing = await pool.query('SELECT * FROM admins WHERE email=$1', [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await pool.query(
      `INSERT INTO admins (full_name, email, password_hash)
       VALUES ($1, $2, $3) RETURNING admin_id, full_name, email, created_at`,
      [full_name, email, hashedPassword]
    );

    const admin = result.rows[0];
    const token = jwt.sign({ admin_id: admin.admin_id, email: admin.email }, JWT_SECRET, {
      expiresIn: '1h',
    });

    res.status(201).json({ admin, token });
  } catch (err) {
    console.error('Error registering admin:', err);
    res.status(500).json({ message: 'Error registering admin' });
  }
};
