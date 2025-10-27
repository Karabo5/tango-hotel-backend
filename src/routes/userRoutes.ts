import { Router, Request, Response } from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  removeUserProfile,
  editUserProfile,
} from '../controllers/userController';
import { verifyUserToken } from '../middleware/authMiddleware';
import { getUserById } from '../models/userModel';

const router = Router();

// ✅ Extend Request type to include user from token
interface AuthenticatedRequest extends Request {
  user?: {
    userId: number;
    email: string;
  };
}

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/:userId', getUserProfile);
router.put('/:userId', editUserProfile);
router.delete('/:userId', removeUserProfile);

router.get('/profile', verifyUserToken, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;

  if (!userId || isNaN(Number(userId))) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }

  try {
    const user = await getUserById(Number(userId));
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ user });
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
