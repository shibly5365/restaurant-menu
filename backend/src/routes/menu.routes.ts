import { Router } from 'express';
import {
  getAllMenus,
  getMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
  getAllMenusFlat,
} from '../controllers/menu.controller';

const router = Router();

router.get('/', getAllMenus);
router.get('/flat', getAllMenusFlat);
router.get('/:id', getMenuById);
router.post('/', createMenu);
router.put('/:id', updateMenu);
router.delete('/:id', deleteMenu);

export default router;
