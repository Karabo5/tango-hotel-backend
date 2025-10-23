import { Router } from 'express';
import { registerAdmin, loginAdmin } from '../controllers/adminController';
import { verifyAdminToken } from '../middleware/authMiddleware';
import { getAdminProfile } from '../controllers/adminController';

const router = Router();

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.get('/profile', verifyAdminToken, getAdminProfile);

export default router;
