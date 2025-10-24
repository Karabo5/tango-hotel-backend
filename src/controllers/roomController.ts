import { Request, Response } from 'express';
import * as roomModel from '../models/roomModel';

export const addRoom = async (req: Request, res: Response) => {
  try {
    const { name, type, price, status, capacity, description, amenities, image } = req.body;

    if (!name || !type || !price || !status || !capacity) {
      return res.status(400).json({ message: 'All required fields must be filled in.' });
    }

    const newRoom = await roomModel.addRoom({
      name,
      type,
      price,
      status,
      capacity,
      description,
      amenities,
      image,
    });

    res.status(201).json(newRoom);
  } catch (err) {
    console.error('❌ Error adding room:', err);
    res.status(500).json({ message: 'Server error while adding room.' });
  }
};

export const updateRoom = async (req: Request, res: Response) => {
  try {
    const roomId = Number(req.params.roomId);
    const { name, type, price, status, capacity, description, amenities, image } = req.body;

    if (!name || !type || !price || !status || !capacity) {
      return res.status(400).json({ message: 'All required fields must be filled in.' });
    }

    const updatedRoom = await roomModel.updateRoom(roomId, {
      name,
      type,
      price,
      status,
      capacity,
      description,
      amenities,
      image,
    });

    if (!updatedRoom) {
      return res.status(404).json({ message: 'Room not found or update failed.' });
    }

    res.status(200).json(updatedRoom);
  } catch (err) {
    console.error('❌ Error updating room:', err);
    res.status(500).json({ message: 'Server error while updating room.' });
  }
};

export const getRoomImage = async (req: Request, res: Response) => {
  try {
    const roomId = Number(req.params.roomId);
    const image = await roomModel.getRoomImage(roomId);

    if (!image) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json({ image });
  } catch (err) {
    console.error('❌ Error fetching room image:', err);
    res.status(500).json({ message: 'Error fetching room image' });
  }
};

export const getRoomPrice = async (req: Request, res: Response) => {
  try {
    const roomId = Number(req.params.roomId);
    const price = await roomModel.getRoomPrice(roomId);

    if (price === undefined) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json({ price });
  } catch (err) {
    console.error('❌ Error fetching room price:', err);
    res.status(500).json({ message: 'Error fetching room price' });
  }
};


export const getRoomType = async (req: Request, res: Response) => {
  try {
    const roomId = Number(req.params.roomId);
    const type = await roomModel.getRoomType(roomId);

    if (!type) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json({ type });
  } catch (err) {
    console.error('❌ Error fetching room type:', err);
    res.status(500).json({ message: 'Error fetching room type' });
  }
};
