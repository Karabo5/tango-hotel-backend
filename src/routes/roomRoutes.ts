import { Router } from "express";
import {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController";
import { verifyAdminToken } from "../middleware/authMiddleware";

const router = Router();

router.post("/", verifyAdminToken, createRoom);
router.get("/", getRooms);
router.get("/:id", getRoomById);
router.put("/:id", verifyAdminToken, updateRoom);
router.delete("/:id", verifyAdminToken, deleteRoom);

export default router;
