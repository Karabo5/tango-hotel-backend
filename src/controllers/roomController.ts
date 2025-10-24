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

  // Log incoming request data
  console.log('Incoming room data:', req.body);

  // Basic validation
  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Normalize amenities to a comma-separated string
    const amenitiesString = Array.isArray(amenities)
      ? amenities.join(', ')
      : amenities || '';

    console.log('Normalized amenities:', amenitiesString);

    // Insert into database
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

    // Log success
    console.log('Room inserted successfully:', newRoom);

    // Return response
    res.status(201).json({ room: newRoom });
  } catch (err: any) {
    // Log full error object
    console.error('Room creation error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
