import { Router } from 'express';
import * as roomModel from '../models/roomModel';

const router = Router();

// Fetch room image
router.get('/:roomId/image', async (req, res) => {
    const roomId = Number(req.params.roomId);
    const image = await roomModel.getRoomImage(roomId);
    res.json({ image });
});

// Fetch room price
router.get('/:roomId/price', async (req, res) => {
    const roomId = Number(req.params.roomId);
    const price = await roomModel.getRoomPrice(roomId);
    res.json({ price });
});

// Fetch room type
router.get('/:roomId/type', async (req, res) => {
    const roomId = Number(req.params.roomId);
    const type = await roomModel.getRoomType(roomId);
    res.json({ type });
});

export default router;
