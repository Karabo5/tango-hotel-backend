"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoom = void 0;
const db_1 = __importDefault(require("../config/db"));
const createRoom = async (req, res) => {
    const { name, type, price, status, capacity, description, amenities, image } = req.body;
    if (!name || !type || !price || !status || !capacity) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
        const result = await db_1.default.query(`INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, name, type, price, status, capacity, description, amenities, image, created_at`, [name, type, price, status, capacity, description || '', amenities || [], image || '']);
        res.status(201).json({ room: result.rows[0] });
    }
    catch (err) {
        console.error('Error creating room:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.createRoom = createRoom;
