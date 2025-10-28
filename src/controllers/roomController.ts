import { Request, Response } from "express";
import {
  getRoomsFromDB,
  createRoomInDB,
  getRoomByIdFromDB,
  updateRoomInDB,
  deleteRoomFromDB,
} from "../models/roomModel";

export const createRoom = async (req: Request, res: Response) => {
  const { name, type, price, status, capacity, description, amenities, image } =
    req.body;

  if (!name || !type || !price || !status || !capacity) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const amenitiesString = Array.isArray(amenities)
      ? amenities.join(", ")
      : amenities || "";

    const newRoom = await createRoomInDB(
      name,
      type,
      price,
      status,
      capacity,
      description || "",
      amenitiesString,
      image || ""
    );

    res.status(201).json({ room: newRoom });
  } catch (err: any) {
    console.error("Room creation error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getRooms = async (_req: Request, res: Response) => {
  try {
    const rooms = await getRoomsFromDB();
    res.status(200).json(rooms);
  } catch (err: any) {
    console.error("Room fetch error:", err);
    res.status(500).json({ error: "Failed to fetch rooms" });
  }
};

export const getRoomById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const room = await getRoomByIdFromDB(Number(id));
    if (!room) return res.status(404).json({ error: "Room not found" });
    res.status(200).json(room);
  } catch (err: any) {
    console.error("Room fetch by ID error:", err);
    res.status(500).json({ error: "Failed to fetch room" });
  }
};

export const updateRoom = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, type, price, status, capacity, description, amenities, image } =
    req.body;

  try {
    const amenitiesString = Array.isArray(amenities)
      ? amenities.join(", ")
      : amenities || "";

    const updatedRoom = await updateRoomInDB(
      Number(id),
      name,
      type,
      price,
      status,
      capacity,
      description || "",
      amenitiesString,
      image || ""
    );

    if (!updatedRoom) return res.status(404).json({ error: "Room not found" });

    res
      .status(200)
      .json({ message: "Room updated successfully", room: updatedRoom });
  } catch (err: any) {
    console.error("Room update error:", err);
    res.status(500).json({ error: "Failed to update room" });
  }
};

export const deleteRoom = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const deleted = await deleteRoomFromDB(Number(id));
    if (!deleted) return res.status(404).json({ error: "Room not found" });
    res.status(200).json({ message: "Room deleted successfully" });
  } catch (err: any) {
    console.error("Room deletion error:", err);
    res.status(500).json({ error: "Failed to delete room" });
  }
};
