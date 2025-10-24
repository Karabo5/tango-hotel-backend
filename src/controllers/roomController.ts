import { Request, Response } from 'express';
import { createRoomInDB } from '../models/roomModel';

export const createRoom = async (req: Request, res: Response) => {
  const {
    name,
    type,
    price,
    status,
    capacity,
    description,
    amenities,
    image
  } = req.body;

  // Log incoming data for debugging
  console.log('Incoming room data:', req.body);

  // Basic validation
  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Normalize amenities to string
    const amenitiesString = Array.isArray(amenities)
      ? amenities.join(', ')
      : amenities || '';

    const newRoom = await createRoomInDB(
      name,
      type,
      price,
      status,
      capacity,
      description || '',
      amenitiesString,
      image || ''
    );

    res.status(201).json({ room: newRoom });
  } catch (err: any) {
    console.error('Room creation error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};
