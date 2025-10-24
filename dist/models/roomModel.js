"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRoom = exports.updateRoom = exports.createRoom = exports.getRoomById = exports.getAllRooms = void 0;
const db_1 = __importDefault(require("../config/db"));
const getAllRooms = async () => {
    const { rows } = await db_1.default.query('SELECT * FROM rooms ORDER BY id ASC');
    return rows;
};
exports.getAllRooms = getAllRooms;
const getRoomById = async (id) => {
    const { rows } = await db_1.default.query('SELECT * FROM rooms WHERE id = $1', [id]);
    return rows[0] || null;
};
exports.getRoomById = getRoomById;
const createRoom = async (name, type, price, status, capacity, description, amenities, image) => {
    const { rows } = await db_1.default.query(`INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`, [name, type, price, status, capacity, description, amenities, image]);
    return rows[0];
};
exports.createRoom = createRoom;
const updateRoom = async (id, name, type, price, status, capacity, description, amenities, image) => {
    const { rows } = await db_1.default.query(`UPDATE rooms
     SET name=$1, type=$2, price=$3, status=$4, capacity=$5, description=$6, amenities=$7, image=$8
     WHERE id=$9
     RETURNING *`, [name, type, price, status, capacity, description, amenities, image, id]);
    return rows[0] || null;
};
exports.updateRoom = updateRoom;
const deleteRoom = async (id) => {
    const { rows } = await db_1.default.query('DELETE FROM rooms WHERE id=$1 RETURNING *', [id]);
    return rows[0] || null;
};
exports.deleteRoom = deleteRoom;
