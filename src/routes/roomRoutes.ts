import { Router } from 'express';
import { createRoom, getRooms } from '../controllers/roomController';
import { verifyAdminToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/', verifyAdminToken, createRoom);
router.get('/', getRooms); 

export default router;
