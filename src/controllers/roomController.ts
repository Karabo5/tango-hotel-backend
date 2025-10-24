import { Request, Response } from 'express';
import { createRoomInDB } from '../models/roomModel';

export const createRoom = async (req: Request, res: Response) => {
  const { name, type, price, status, capacity, description, amenities, image } = req.body;

  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const newRoom = await createRoomInDB(
      name,
      type,
      price,
      status,
      capacity,
      description || '',
      Array.isArray(amenities) ? amenities.join(', ') : amenities || '',
      image || ''
    );

    res.status(201).json({ room: newRoom });
  } catch (err) {
    console.error('Error creating room:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
