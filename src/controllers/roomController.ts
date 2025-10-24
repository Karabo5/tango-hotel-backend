import { Request, Response } from 'express';
import { getRoomsFromDB, createRoomInDB } from '../models/roomModel';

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

  console.log('Incoming room data:', req.body);

  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const amenitiesString = Array.isArray(amenities)
      ? amenities.join(', ')
      : amenities || '';

    console.log('Normalized amenities:', amenitiesString);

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

    console.log('Room inserted successfully:', newRoom);

    res.status(201).json({ room: newRoom });
  } catch (err: any) {
    console.error('Room creation error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await getRoomsFromDB();
    res.status(200).json(rooms);
  } catch (err: any) {
    console.error('Room fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

