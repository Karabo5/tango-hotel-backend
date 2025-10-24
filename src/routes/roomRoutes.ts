import { Router } from 'express';
import * as roomController from '../controllers/roomController';

const router = Router();

router.post('/', roomController.addRoom);


router.get('/:roomId/image', roomController.getRoomImage);
router.get('/:roomId/price', roomController.getRoomPrice);
router.get('/:roomId/type', roomController.getRoomType);
router.put('/:roomId', roomController.updateRoom);

// router.get('/', roomController.getAllRooms);
// router.get('/:roomId', roomController.getRoomById);
// router.put('/:roomId', roomController.updateRoom);
// router.delete('/:roomId', roomController.deleteRoom);

export default router;
