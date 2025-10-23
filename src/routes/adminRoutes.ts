import { Router } from 'express';
import * as adminController from '../controllers/adminController';
import { verifyAdminToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/auth/register', adminController.registerAdmin);
router.post('/auth/login', adminController.loginAdmin);

router.post('/rooms', verifyAdminToken, adminController.addRoom);
router.put('/rooms/:roomId', verifyAdminToken, adminController.editRoom);
router.delete('/rooms/:roomId', verifyAdminToken, adminController.removeRoom);

router.get('/rooms', adminController.listRooms);

export default router;
