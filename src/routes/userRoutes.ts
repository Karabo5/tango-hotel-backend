import { Router } from 'express';
import { registerUser, loginUser, getUserProfile, removeUserProfile} from '../controllers/userController';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/:userId', getUserProfile);
router.delete('/:userId', removeUserProfile);

export default router;
