import { Router, Request, Response } from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  removeUserProfile,
  editUserProfile,
  getAllUsers,
  getUserStats,
} from '../controllers/userController';
import { verifyAdminToken, verifyUserToken } from '../middleware/authMiddleware';
import { getUserById } from '../models/userModel';

const router = Router();

interface AuthenticatedRequest extends Request {
  user?: { userId: number; email: string };
}

router.post('/register', registerUser);
router.post('/login', loginUser);

router.get(
  '/profile',
  verifyUserToken,
  async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.user?.userId;

    if (!userId || typeof userId !== 'number' || isNaN(userId)) {
      console.error('Invalid userId in token:', req.user);
      return res.status(400).json({ error: 'Invalid or missing user ID in token' });
    }

    try {
      const user = await getUserById(userId);
      if (!user) return res.status(404).json({ error: 'User not found' });
      res.status(200).json({ user });
    } catch (err) {
      console.error('Error fetching profile:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

router.get('/stats', verifyAdminToken, getUserStats);
router.get('/', getAllUsers);

router.get('/:userId', getUserProfile);
router.put('/:userId', editUserProfile);
router.delete('/:userId', removeUserProfile);

console.log('Incoming path:', decodeURIComponent(router.stack?.[0]?.route?.path || ''));

export default router;
