"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRoomFromDB = exports.updateRoomInDB = exports.getRoomByIdFromDB = exports.getRoomsFromDB = exports.createRoomInDB = void 0;
const db_1 = __importDefault(require("../config/db"));
const createRoomInDB = async (name, type, price, status, capacity, description, amenities, image) => {
    const { rows } = await db_1.default.query(`INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`, [name, type, price, status, capacity, description, amenities, image]);
    return rows[0];
};
exports.createRoomInDB = createRoomInDB;
const getRoomsFromDB = async () => {
    const { rows } = await db_1.default.query("SELECT * FROM rooms ORDER BY created_at DESC");
    return rows;
};
exports.getRoomsFromDB = getRoomsFromDB;
const getRoomByIdFromDB = async (id) => {
    const { rows } = await db_1.default.query("SELECT * FROM rooms WHERE id = $1", [id]);
    return rows[0] || null;
};
exports.getRoomByIdFromDB = getRoomByIdFromDB;
const updateRoomInDB = async (id, name, type, price, status, capacity, description, amenities, image) => {
    const { rows } = await db_1.default.query(`UPDATE rooms
     SET name = COALESCE($1, name),
         type = COALESCE($2, type),
         price = COALESCE($3, price),
         status = COALESCE($4, status),
         capacity = COALESCE($5, capacity),
         description = COALESCE($6, description),
         amenities = COALESCE($7, amenities),
         image = COALESCE($8, image)
     WHERE id = $9
     RETURNING *`, [name, type, price, status, capacity, description, amenities, image, id]);
    return rows[0] || null;
};
exports.updateRoomInDB = updateRoomInDB;
const deleteRoomFromDB = async (id) => {
    const { rowCount } = await db_1.default.query("DELETE FROM rooms WHERE id = $1", [
        id,
    ]);
    return rowCount > 0;
};
exports.deleteRoomFromDB = deleteRoomFromDB;
