import pool from '../config/db';
import { Room } from '../types/roomTypes';

export const getAllRooms = async (): Promise<Room[]> => {
  const { rows } = await pool.query('SELECT * FROM rooms ORDER BY id ASC');
  return rows;
};

export const getRoomById = async (id: number): Promise<Room | null> => {
  const { rows } = await pool.query('SELECT * FROM rooms WHERE id = $1', [id]);
  return rows[0] || null;
};

export const createRoom = async (
  name: string,
  type: string,
  price: number,
  status: string,
  capacity: number,
  description: string,
  amenities: string,
  image: string
): Promise<Room> => {
  const { rows } = await pool.query(
    `INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [name, type, price, status, capacity, description, amenities, image]
  );
  return rows[0];
};

export const updateRoom = async (
  id: number,
  name: string,
  type: string,
  price: number,
  status: string,
  capacity: number,
  description: string,
  amenities: string,
  image: string
): Promise<Room | null> => {
  const { rows } = await pool.query(
    `UPDATE rooms
     SET name=$1, type=$2, price=$3, status=$4, capacity=$5, description=$6, amenities=$7, image=$8
     WHERE id=$9
     RETURNING *`,
    [name, type, price, status, capacity, description, amenities, image, id]
  );
  return rows[0] || null;
};

export const deleteRoom = async (id: number): Promise<Room | null> => {
  const { rows } = await pool.query('DELETE FROM rooms WHERE id=$1 RETURNING *', [id]);
  return rows[0] || null;
};
