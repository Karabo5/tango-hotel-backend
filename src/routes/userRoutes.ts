import { Router } from 'express';
import { registerUser, loginUser, getUserProfile, removeUserProfile, editUserProfile} from '../controllers/userController';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/:userId', getUserProfile);
router.put('/:userId', editUserProfile);
router.delete('/:userId', removeUserProfile);

export default router;
