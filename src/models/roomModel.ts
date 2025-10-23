import pool from '../config/db';
import { Room } from '../types/roomTypes';

export const addRoom = async (room: Room) => {
    try {
        const { admin_id, room_number, room_type, price_per_night, is_available, capacity, description } = room;
        const query = `
        INSERT INTO rooms (admin_id, room_number, room_type, price_per_night, is_available, capacity, description)
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *;
      `;
        const { rows } = await pool.query(query, [
            admin_id,
            room_number,
            room_type,
            price_per_night,
            is_available ?? true,
            capacity,
            description
        ]);
        return rows[0];
    } catch (err: any) {
        console.error("SQL Error in addRoom:", err.message);
        console.error(err);
        throw err;
    }
};


export const getAllRooms = async () => {
    const { rows } = await pool.query('SELECT * FROM rooms ORDER BY room_id ASC');
    return rows;
};

export const getRoomById = async (roomId: number) => {
    const { rows } = await pool.query('SELECT * FROM rooms WHERE room_id=$1', [roomId]);
    return rows[0];
};

export const updateRoom = async (roomId: number, updates: Partial<Room>) => {
  const existingRoomQuery = 'SELECT * FROM rooms WHERE room_id=$1';
  const { rows } = await pool.query(existingRoomQuery, [roomId]);
  const room = rows[0];
  if (!room) return null;

  const updatedRoom = {
    room_number: updates.room_number ?? room.room_number,
    room_type: updates.room_type ?? room.room_type,
    price_per_night: updates.price_per_night ?? room.price_per_night,
    is_available: updates.is_available ?? room.is_available,
    capacity: updates.capacity ?? room.capacity,
    description: updates.description ?? room.description,
  };

  const query = `
    UPDATE rooms
    SET 
      room_number=$1,
      room_type=$2,
      price_per_night=$3,
      is_available=$4,
      capacity=$5,
      description=$6,
      updated_at=NOW()
    WHERE room_id=$7
    RETURNING *;
  `;

  const values = [
    updatedRoom.room_number,
    updatedRoom.room_type,
    updatedRoom.price_per_night,
    updatedRoom.is_available,
    updatedRoom.capacity,
    updatedRoom.description,
    roomId,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export const deleteRoom = async (roomId: number) => {
    const { rows } = await pool.query('DELETE FROM rooms WHERE room_id=$1 RETURNING *', [roomId]);
    return rows[0];
};

export const getRoomImage = async (roomId: number) => {
    const { rows } = await pool.query('SELECT description AS image FROM rooms WHERE room_id=$1', [roomId]);
    return rows[0]?.image;
};

export const getRoomPrice = async (roomId: number) => {
    const { rows } = await pool.query('SELECT price_per_night FROM rooms WHERE room_id=$1', [roomId]);
    return rows[0]?.price_per_night;
};

export const getRoomType = async (roomId: number) => {
    const { rows } = await pool.query('SELECT room_type FROM rooms WHERE room_id=$1', [roomId]);
    return rows[0]?.room_type;
};
