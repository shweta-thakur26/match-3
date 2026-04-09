import { Router } from 'express';
import { getLevels, getLevelById } from '../controllers/levelController.js';

const router = Router();

router.get('/', getLevels);
router.get('/:id', getLevelById);

export default router;
