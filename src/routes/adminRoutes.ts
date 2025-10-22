import { Router } from 'express';
import * as adminController from '../controllers/adminController';

const router = Router();

router.post('/rooms', adminController.addRoom);
router.get('/rooms', adminController.listRooms);
router.put('/rooms/:roomId', adminController.editRoom);
router.delete('/rooms/:roomId', adminController.removeRoom);

export default router;
