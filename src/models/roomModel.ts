import pool from "../config/db";
import { Room } from "../types/roomTypes";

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
  const { rows } = await pool.query(
    `INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [name, type, price, status, capacity, description, amenities, image]
  );
  return rows[0];
};

export const getRoomsFromDB = async (): Promise<Room[]> => {
  const { rows } = await pool.query(
    "SELECT * FROM rooms ORDER BY created_at DESC"
  );
  return rows;
};

export const getRoomByIdFromDB = async (id: number): Promise<Room | null> => {
  const { rows } = await pool.query("SELECT * FROM rooms WHERE id = $1", [id]);
  return rows[0] || null;
};

export const updateRoomInDB = async (
  id: number,
  name?: string,
  type?: string,
  price?: number,
  status?: string,
  capacity?: number,
  description?: string,
  amenities?: string,
  image?: string
): Promise<Room | null> => {
  const { rows } = await pool.query(
    `UPDATE rooms
     SET name = COALESCE($1, name),
         type = COALESCE($2, type),
         price = COALESCE($3, price),
         status = COALESCE($4, status),
         capacity = COALESCE($5, capacity),
         description = COALESCE($6, description),
         amenities = COALESCE($7, amenities),
         image = COALESCE($8, image)
     WHERE id = $9
     RETURNING *`,
    [name, type, price, status, capacity, description, amenities, image, id]
  );
  return rows[0] || null;
};

export const deleteRoomFromDB = async (id: number): Promise<boolean> => {
  const { rowCount } = await pool.query("DELETE FROM rooms WHERE id = $1", [
    id,
  ]);
  return rowCount > 0;
};
