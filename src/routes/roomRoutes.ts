import { Router } from 'express';
import { createRoom } from '../controllers/roomController';
import { verifyAdminToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/', verifyAdminToken, createRoom);

export default router;
