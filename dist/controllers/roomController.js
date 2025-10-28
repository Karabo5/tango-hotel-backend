"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRoom = exports.updateRoom = exports.getRoomById = exports.getRooms = exports.createRoom = void 0;
const roomModel_1 = require("../models/roomModel");
const createRoom = async (req, res) => {
    const { name, type, price, status, capacity, description, amenities, image } = req.body;
    if (!name || !type || !price || !status || !capacity) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    try {
        const amenitiesString = Array.isArray(amenities)
            ? amenities.join(", ")
            : amenities || "";
        const newRoom = await (0, roomModel_1.createRoomInDB)(name, type, price, status, capacity, description || "", amenitiesString, image || "");
        res.status(201).json({ room: newRoom });
    }
    catch (err) {
        console.error("Room creation error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.createRoom = createRoom;
const getRooms = async (_req, res) => {
    try {
        const rooms = await (0, roomModel_1.getRoomsFromDB)();
        res.status(200).json(rooms);
    }
    catch (err) {
        console.error("Room fetch error:", err);
        res.status(500).json({ error: "Failed to fetch rooms" });
    }
};
exports.getRooms = getRooms;
const getRoomById = async (req, res) => {
    const { id } = req.params;
    try {
        const room = await (0, roomModel_1.getRoomByIdFromDB)(Number(id));
        if (!room)
            return res.status(404).json({ error: "Room not found" });
        res.status(200).json(room);
    }
    catch (err) {
        console.error("Room fetch by ID error:", err);
        res.status(500).json({ error: "Failed to fetch room" });
    }
};
exports.getRoomById = getRoomById;
const updateRoom = async (req, res) => {
    const { id } = req.params;
    const { name, type, price, status, capacity, description, amenities, image } = req.body;
    try {
        const amenitiesString = Array.isArray(amenities)
            ? amenities.join(", ")
            : amenities || "";
        const updatedRoom = await (0, roomModel_1.updateRoomInDB)(Number(id), name, type, price, status, capacity, description || "", amenitiesString, image || "");
        if (!updatedRoom)
            return res.status(404).json({ error: "Room not found" });
        res
            .status(200)
            .json({ message: "Room updated successfully", room: updatedRoom });
    }
    catch (err) {
        console.error("Room update error:", err);
        res.status(500).json({ error: "Failed to update room" });
    }
};
exports.updateRoom = updateRoom;
const deleteRoom = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await (0, roomModel_1.deleteRoomFromDB)(Number(id));
        if (!deleted)
            return res.status(404).json({ error: "Room not found" });
        res.status(200).json({ message: "Room deleted successfully" });
    }
    catch (err) {
        console.error("Room deletion error:", err);
        res.status(500).json({ error: "Failed to delete room" });
    }
};
exports.deleteRoom = deleteRoom;
