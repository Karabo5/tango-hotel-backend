import { Request, Response } from 'express';
import pool from '../config/db';

export const createRoom = async (req: Request, res: Response) => {
  const { name, type, price, status, capacity, description, amenities, image } = req.body;

  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, name, type, price, status, capacity, description, amenities, image, created_at`,
      [name, type, price, status, capacity, description || '', amenities || [], image || '']
    );

    res.status(201).json({ room: result.rows[0] });
  } catch (err) {
    console.error('Error creating room:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
