import { Request, Response } from 'express';
import * as roomModel from '../models/roomModel';
import pool from '../config/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'tango_jwt_secret_key';
const SALT_ROUNDS = 10;

interface AuthRequest extends Request {
    admin?: { admin_id: number; email: string };
}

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
            return res.status(400).json({ message: 'Password must be at least 6 characters long and contain letters and numbers' });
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

        const token = jwt.sign({ admin_id: admin.admin_id, email: admin.email }, JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({ admin, token });
    } catch (err) {
        console.error('Error registering admin:', err);
        res.status(500).json({ message: 'Error registering admin' });
    }
};

export const loginAdmin = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const result = await pool.query('SELECT * FROM admins WHERE email=$1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const admin = result.rows[0];
        const match = await bcrypt.compare(password, admin.password_hash);

        if (!match) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ admin_id: admin.admin_id, email: admin.email }, JWT_SECRET, { expiresIn: '1h' });

        res.json({ admin: { admin_id: admin.admin_id, full_name: admin.full_name, email: admin.email }, token });
    } catch (err) {
        console.error('Error logging in admin:', err);
        res.status(500).json({ message: 'Error logging in admin' });
    }
};

export const addRoom = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.admin) return res.status(403).json({ message: 'Unauthorized' });

        const { room_number, room_type, price_per_night, capacity, description } = req.body;

        if (!room_number || !price_per_night) {
            return res.status(400).json({ message: 'room_number and price_per_night are required' });
        }

        const roomData = {
            ...req.body,
            admin_id: req.admin.admin_id,
            room_type: room_type || 'Standard Room',
            is_available: req.body.is_available !== undefined ? req.body.is_available : true
        };

        const room = await roomModel.addRoom(roomData);

        res.status(201).json(room);
    } catch (err) {
        console.error('Error adding room:', err);
        res.status(500).json({ message: 'Error adding room' });
    }
};

export const listRooms = async (req: Request, res: Response) => {
    try {
        const rooms = await roomModel.getAllRooms();
        res.json(rooms);
    } catch (err) {
        console.error('Error fetching rooms:', err);
        res.status(500).json({ message: 'Error fetching rooms' });
    }
};

export const editRoom = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.admin) return res.status(403).json({ message: 'Unauthorized' });

        const { room_number, room_type, price_per_night, capacity, description, is_available } = req.body;

        if (!room_number && !room_type && !price_per_night && !capacity && !description && is_available === undefined) {
            return res.status(400).json({ message: 'At least one field is required to update' });
        }

        const roomId = Number(req.params.roomId);

        const updateData: any = {};
        if (room_number !== undefined) updateData.room_number = room_number;
        if (room_type !== undefined) updateData.room_type = room_type;
        if (price_per_night !== undefined) updateData.price_per_night = price_per_night;
        if (capacity !== undefined) updateData.capacity = capacity;
        if (description !== undefined) updateData.description = description;
        if (is_available !== undefined) updateData.is_available = is_available;

        const updatedRoom = await roomModel.updateRoom(roomId, updateData);

        if (!updatedRoom) return res.status(404).json({ message: 'Room not found' });

        res.json(updatedRoom);
    } catch (err) {
        console.error('Error updating room:', err);
        res.status(500).json({ message: 'Error updating room' });
    }
};

export const removeRoom = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.admin) return res.status(403).json({ message: 'Unauthorized' });

        const roomId = Number(req.params.roomId);
        const deletedRoom = await roomModel.deleteRoom(roomId);

        if (!deletedRoom) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json({ message: 'Room deleted', room: deletedRoom });
    } catch (err) {
        console.error('Error deleting room:', err);
        res.status(500).json({ message: 'Error deleting room' });
    }
};

