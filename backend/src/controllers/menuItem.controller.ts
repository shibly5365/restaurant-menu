import { Request, Response } from 'express';
import prisma from '../lib/prisma';

// Get items by menu ID
export const getItemsByMenuId = async (req: Request, res: Response): Promise<void> => {
  try {
    const { menuId } = req.params;
    const items = await prisma.menuItem.findMany({
      where: { menuId },
      orderBy: { createdAt: 'asc' },
    });
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch menu items' });
  }
};

// Get a single item
export const getItemById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const item = await prisma.menuItem.findUnique({
      where: { id },
      include: { menu: true },
    });

    if (!item) {
      res.status(404).json({ success: false, error: 'Menu item not found' });
      return;
    }

    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch menu item' });
  }
};

// Create a menu item
export const createMenuItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, price, menuId } = req.body;

    if (!name || !price || !menuId) {
      res.status(400).json({ success: false, error: 'Name, price, and menuId are required' });
      return;
    }

    const menu = await prisma.menu.findUnique({ where: { id: menuId } });
    if (!menu) {
      res.status(400).json({ success: false, error: 'Menu not found' });
      return;
    }

    const item = await prisma.menuItem.create({
      data: {
        name,
        description: description || null,
        price: parseFloat(price),
        menuId,
      },
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create menu item' });
  }
};

// Update a menu item
export const updateMenuItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, price, menuId } = req.body;

    const existing = await prisma.menuItem.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, error: 'Menu item not found' });
      return;
    }

    if (menuId) {
      const menu = await prisma.menu.findUnique({ where: { id: menuId } });
      if (!menu) {
        res.status(400).json({ success: false, error: 'Menu not found' });
        return;
      }
    }

    const item = await prisma.menuItem.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(menuId && { menuId }),
      },
    });

    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update menu item' });
  }
};

// Delete a menu item
export const deleteMenuItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const existing = await prisma.menuItem.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, error: 'Menu item not found' });
      return;
    }

    await prisma.menuItem.delete({ where: { id } });
    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete menu item' });
  }
};
