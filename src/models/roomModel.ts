import pool from '../config/db';
import { Room } from '../types/roomTypes';

export const createRoomInDB = async (
  name: string,
  type: string,
  price: number,
  status: string,
  capacity: number,
  description: string,
  amenities: string,
  image: string
): Promise<Room> => {
  try {
    const { rows } = await pool.query(
      `INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [name, type, price, status, capacity, description, amenities, image]
    );
    return rows[0];
  } catch (err: any) {
    console.error('Database insert error:', err.message);
    throw err;
  }
};

export const getRoomsFromDB = async (): Promise<Room[]> => {
  try {
    const { rows } = await pool.query('SELECT * FROM rooms ORDER BY created_at DESC');
    return rows;
  } catch (err: any) {
    console.error('Database fetch error:', err.message);
    throw err;
  }
};

