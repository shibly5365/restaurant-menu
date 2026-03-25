import { Router } from 'express';
import {
  getItemsByMenuId,
  getItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menuItem.controller';

const router = Router();

router.get('/menu/:menuId', getItemsByMenuId);
router.get('/:id', getItemById);
router.post('/', createMenuItem);
router.put('/:id', updateMenuItem);
router.delete('/:id', deleteMenuItem);

export default router;
