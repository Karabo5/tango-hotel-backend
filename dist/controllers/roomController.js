"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRooms = exports.createRoom = void 0;
const roomModel_1 = require("../models/roomModel");
const createRoom = async (req, res) => {
    const { name, type, price, status, capacity, description, amenities, image } = req.body;
    console.log('Incoming room data:', req.body);
    if (!name || !type || !price || !status || !capacity) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
        const amenitiesString = Array.isArray(amenities)
            ? amenities.join(', ')
            : amenities || '';
        console.log('Normalized amenities:', amenitiesString);
        const newRoom = await (0, roomModel_1.createRoomInDB)(name, type, price, status, capacity, description || '', amenitiesString, image || '');
        console.log('Room inserted successfully:', newRoom);
        res.status(201).json({ room: newRoom });
    }
    catch (err) {
        console.error('Room creation error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.createRoom = createRoom;
const getRooms = async (req, res) => {
    try {
        const rooms = await (0, roomModel_1.getRoomsFromDB)();
        res.status(200).json(rooms);
    }
    catch (err) {
        console.error('Room fetch error:', err);
        res.status(500).json({ error: 'Failed to fetch rooms' });
    }
};
exports.getRooms = getRooms;
