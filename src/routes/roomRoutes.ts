// routes/roomRoutes.ts
import { Router } from 'express';
import { getRooms, getRoom, addRoom, editRoom, removeRoom } from '../controllers/roomController';

const router = Router();

router.get('/', getRooms);
router.get('/:roomId', getRoom);
router.post('/', addRoom);
router.put('/:roomId', editRoom);
router.delete('/:roomId', removeRoom);

export default router;
