import { Request, Response } from 'express';
import * as roomModel from '../models/roomModel';

// Fetch room image
export const getRoomImage = async (req: Request, res: Response) => {
    try {
        const roomId = Number(req.params.roomId);
        const image = await roomModel.getRoomImage(roomId);
        if (!image) return res.status(404).json({ message: 'Room not found' });
        res.json({ image });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching room image' });
    }
};

// Fetch room price
export const getRoomPrice = async (req: Request, res: Response) => {
    try {
        const roomId = Number(req.params.roomId);
        const price = await roomModel.getRoomPrice(roomId);
        if (price === undefined) return res.status(404).json({ message: 'Room not found' });
        res.json({ price });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching room price' });
    }
};

// Fetch room type
export const getRoomType = async (req: Request, res: Response) => {
    try {
        const roomId = Number(req.params.roomId);
        const type = await roomModel.getRoomType(roomId);
        if (!type) return res.status(404).json({ message: 'Room not found' });
        res.json({ type });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching room type' });
    }
};
