import { Request, Response } from 'express';
import * as roomModel from '../models/roomModel';

export const addRoom = async (req: Request, res: Response) => {
    try {
        const room = await roomModel.addRoom(req.body);
        res.status(201).json(room);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error adding room' });
    }
};

export const listRooms = async (req: Request, res: Response) => {
    try {
        const rooms = await roomModel.getAllRooms();
        res.json(rooms);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching rooms' });
    }
};

export const editRoom = async (req: Request, res: Response) => {
    try {
        const roomId = Number(req.params.roomId);
        const updatedRoom = await roomModel.updateRoom(roomId, req.body);

        if (!updatedRoom) {
            return res.status(404).json({ message: 'Room not found' });
        }

        res.json(updatedRoom);
    } catch (err) {
        console.error('Error updating room:', err);
        res.status(500).json({ message: 'Error updating room' });
    }
};


export const removeRoom = async (req: Request, res: Response) => {
    try {
        const roomId = Number(req.params.roomId);
        const deletedRoom = await roomModel.deleteRoom(roomId);
        res.json({ message: 'Room deleted', room: deletedRoom });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting room' });
    }
};
