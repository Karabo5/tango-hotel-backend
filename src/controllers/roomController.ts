import { Request, Response } from 'express';
import {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom
} from '../models/roomModel';
import { NewRoom } from '../types/roomTypes';

export const getRooms = async (_req: Request, res: Response) => {
  try {
    const rooms = await getAllRooms();
    res.status(200).json({ rooms });
  } catch (err) {
    console.error('Error fetching rooms:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRoom = async (req: Request, res: Response) => {
  const id = Number(req.params.roomId);
  try {
    const room = await getRoomById(id);
    if (!room) return res.status(404).json({ error: 'Room not found' });
    res.status(200).json({ room });
  } catch (err) {
    console.error('Error fetching room:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addRoom = async (req: Request, res: Response) => {
  const { name, type, price, status, capacity, description, amenities, image }: NewRoom = req.body;

  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  try {
    const newRoom = await createRoom(
      name,
      type,
      price,
      status,
      capacity,
      description || '',
      amenities || '',
      image || ''
    );
    res.status(201).json({ message: 'Room created successfully', room: newRoom });
  } catch (err) {
    console.error('Error creating room:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const editRoom = async (req: Request, res: Response) => {
  const id = Number(req.params.roomId);
  const { name, type, price, status, capacity, description, amenities, image }: NewRoom = req.body;

  try {
    const updatedRoom = await updateRoom(
      id,
      name,
      type,
      price,
      status,
      capacity,
      description || '',
      amenities || '',
      image || ''
    );
    if (!updatedRoom) return res.status(404).json({ error: 'Room not found' });
    res.status(200).json({ message: 'Room updated successfully', room: updatedRoom });
  } catch (err) {
    console.error('Error updating room:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const removeRoom = async (req: Request, res: Response) => {
  const id = Number(req.params.roomId);
  try {
    const deleted = await deleteRoom(id);
    if (!deleted) return res.status(404).json({ error: 'Room not found' });
    res.status(200).json({ message: 'Room deleted successfully' });
  } catch (err) {
    console.error('Error deleting room:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
