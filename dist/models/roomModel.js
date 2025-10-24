"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomType = exports.getRoomPrice = exports.getRoomImage = exports.deleteRoom = exports.updateRoom = exports.getRoomById = exports.getAllRooms = exports.addRoom = void 0;
const db_1 = __importDefault(require("../config/db"));
const addRoom = (room) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { admin_id, room_number, room_type, price_per_night, is_available, capacity, description } = room;
        const query = `
        INSERT INTO rooms (admin_id, room_number, room_type, price_per_night, is_available, capacity, description)
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *;
      `;
        const { rows } = yield db_1.default.query(query, [
            admin_id,
            room_number,
            room_type,
            price_per_night,
            is_available !== null && is_available !== void 0 ? is_available : true,
            capacity,
            description
        ]);
        return rows[0];
    }
    catch (err) {
        console.error("SQL Error in addRoom:", err.message);
        console.error(err);
        throw err;
    }
});
exports.addRoom = addRoom;
const getAllRooms = () => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query('SELECT * FROM rooms ORDER BY room_id ASC');
    return rows;
});
exports.getAllRooms = getAllRooms;
const getRoomById = (roomId) => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query('SELECT * FROM rooms WHERE room_id=$1', [roomId]);
    return rows[0];
});
exports.getRoomById = getRoomById;
const updateRoom = (roomId, updates) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f;
    const existingRoomQuery = 'SELECT * FROM rooms WHERE room_id=$1';
    const { rows } = yield db_1.default.query(existingRoomQuery, [roomId]);
    const room = rows[0];
    if (!room)
        return null;
    const updatedRoom = {
        room_number: (_a = updates.room_number) !== null && _a !== void 0 ? _a : room.room_number,
        room_type: (_b = updates.room_type) !== null && _b !== void 0 ? _b : room.room_type,
        price_per_night: (_c = updates.price_per_night) !== null && _c !== void 0 ? _c : room.price_per_night,
        is_available: (_d = updates.is_available) !== null && _d !== void 0 ? _d : room.is_available,
        capacity: (_e = updates.capacity) !== null && _e !== void 0 ? _e : room.capacity,
        description: (_f = updates.description) !== null && _f !== void 0 ? _f : room.description,
    };
    const query = `
    UPDATE rooms
    SET 
      room_number=$1,
      room_type=$2,
      price_per_night=$3,
      is_available=$4,
      capacity=$5,
      description=$6,
      updated_at=NOW()
    WHERE room_id=$7
    RETURNING *;
  `;
    const values = [
        updatedRoom.room_number,
        updatedRoom.room_type,
        updatedRoom.price_per_night,
        updatedRoom.is_available,
        updatedRoom.capacity,
        updatedRoom.description,
        roomId,
    ];
    const result = yield db_1.default.query(query, values);
    return result.rows[0];
});
exports.updateRoom = updateRoom;
const deleteRoom = (roomId) => __awaiter(void 0, void 0, void 0, function* () {
    const { rows } = yield db_1.default.query('DELETE FROM rooms WHERE room_id=$1 RETURNING *', [roomId]);
    return rows[0];
});
exports.deleteRoom = deleteRoom;
const getRoomImage = (roomId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { rows } = yield db_1.default.query('SELECT description AS image FROM rooms WHERE room_id=$1', [roomId]);
    return (_a = rows[0]) === null || _a === void 0 ? void 0 : _a.image;
});
exports.getRoomImage = getRoomImage;
const getRoomPrice = (roomId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { rows } = yield db_1.default.query('SELECT price_per_night FROM rooms WHERE room_id=$1', [roomId]);
    return (_a = rows[0]) === null || _a === void 0 ? void 0 : _a.price_per_night;
});
exports.getRoomPrice = getRoomPrice;
const getRoomType = (roomId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { rows } = yield db_1.default.query('SELECT room_type FROM rooms WHERE room_id=$1', [roomId]);
    return (_a = rows[0]) === null || _a === void 0 ? void 0 : _a.room_type;
});
exports.getRoomType = getRoomType;
