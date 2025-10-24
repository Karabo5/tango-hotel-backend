import pool from '../config/db';
import { Room } from '../types/roomTypes';

export const addRoom = async (room: Room) => {
  try {
    const { name, type, price, status, capacity, description, amenities, image } = room;

    const query = `
      INSERT INTO rooms (name, type, price, status, capacity, description, amenities, image)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
    const values = [name, type, price, status, capacity, description, amenities, image];
    const { rows } = await pool.query(query, values);
    return rows[0];
  } catch (err: any) {
    console.error('❌ SQL Error in addRoom:', err.message);
    throw err;
  }
};

export const getAllRooms = async () => {
  const { rows } = await pool.query('SELECT * FROM rooms ORDER BY id ASC');
  return rows;
};

export const getRoomById = async (roomId: number) => {
  const { rows } = await pool.query('SELECT * FROM rooms WHERE id = $1', [roomId]);
  return rows[0];
};

export const updateRoom = async (roomId: number, updates: Partial<Room>) => {
  const { rows } = await pool.query('SELECT * FROM rooms WHERE id = $1', [roomId]);
  const room = rows[0];
  if (!room) return null;

  const updatedRoom = {
    name: updates.name ?? room.name,
    type: updates.type ?? room.type,
    price: updates.price ?? room.price,
    status: updates.status ?? room.status,
    capacity: updates.capacity ?? room.capacity,
    description: updates.description ?? room.description,
    amenities: updates.amenities ?? room.amenities,
    image: updates.image ?? room.image,
  };

  const query = `
    UPDATE rooms
    SET name = $1, type = $2, price = $3, status = $4, capacity = $5,
        description = $6, amenities = $7, image = $8, updated_at = NOW()
    WHERE id = $9
    RETURNING *;
  `;
  const values = [
    updatedRoom.name,
    updatedRoom.type,
    updatedRoom.price,
    updatedRoom.status,
    updatedRoom.capacity,
    updatedRoom.description,
    updatedRoom.amenities,
    updatedRoom.image,
    roomId,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export const deleteRoom = async (roomId: number) => {
  const { rows } = await pool.query('DELETE FROM rooms WHERE id = $1 RETURNING *', [roomId]);
  return rows[0];
};

export const getRoomImage = async (roomId: number) => {
  const { rows } = await pool.query('SELECT image FROM rooms WHERE id = $1', [roomId]);
  return rows[0]?.image;
};

export const getRoomPrice = async (roomId: number) => {
  const { rows } = await pool.query('SELECT price FROM rooms WHERE id = $1', [roomId]);
  return rows[0]?.price;
};

export const getRoomType = async (roomId: number) => {
  const { rows } = await pool.query('SELECT type FROM rooms WHERE id = $1', [roomId]);
  return rows[0]?.type;
};
