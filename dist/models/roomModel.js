"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomsFromDB = exports.createRoomInDB = void 0;
const db_1 = __importDefault(require("../config/db"));
const createRoomInDB = async (name, type, price, status, capacity, description, amenities, image) => {
    try {
        const { rows } = await db_1.default.query(`INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`, [name, type, price, status, capacity, description, amenities, image]);
        return rows[0];
    }
    catch (err) {
        console.error('Database insert error:', err.message);
        throw err;
    }
};
exports.createRoomInDB = createRoomInDB;
const getRoomsFromDB = async () => {
    try {
        const { rows } = await db_1.default.query('SELECT * FROM rooms ORDER BY created_at DESC');
        return rows;
    }
    catch (err) {
        console.error('Database fetch error:', err.message);
        throw err;
    }
};
exports.getRoomsFromDB = getRoomsFromDB;
