import { Request, Response } from 'express';
import prisma from '../lib/prisma';

// Get all top-level menus (with their children and items)
export const getAllMenus = async (req: Request, res: Response): Promise<void> => {
  try {
    const menus = await prisma.menu.findMany({
      where: { parentId: null },
      include: {
        items: true,
        subMenus: {
          include: {
            items: true,
            subMenus: {
              include: {
                items: true,
                subMenus: {
                  include: {
                    items: true,
                    subMenus: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    res.json({ success: true, data: menus });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch menus' });
  }
};

// Get a single menu by ID
export const getMenuById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const menu = await prisma.menu.findUnique({
      where: { id },
      include: {
        items: true,
        subMenus: {
          include: {
            items: true,
            subMenus: {
              include: {
                items: true,
                subMenus: true,
              },
            },
          },
        },
        parent: true,
      },
    });

    if (!menu) {
      res.status(404).json({ success: false, error: 'Menu not found' });
      return;
    }

    res.json({ success: true, data: menu });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch menu' });
  }
};

// Create a new menu
export const createMenu = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, parentId } = req.body;

    if (!name) {
      res.status(400).json({ success: false, error: 'Menu name is required' });
      return;
    }

    // Verify parent exists if parentId provided
    if (parentId) {
      const parent = await prisma.menu.findUnique({ where: { id: parentId } });
      if (!parent) {
        res.status(400).json({ success: false, error: 'Parent menu not found' });
        return;
      }
    }

    const menu = await prisma.menu.create({
      data: {
        name,
        description: description || null,
        parentId: parentId || null,
      },
      include: {
        items: true,
        subMenus: true,
        parent: true,
      },
    });

    res.status(201).json({ success: true, data: menu });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create menu' });
  }
};

// Update a menu
export const updateMenu = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, parentId } = req.body;

    const existing = await prisma.menu.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, error: 'Menu not found' });
      return;
    }

    // Prevent circular reference
    if (parentId === id) {
      res.status(400).json({ success: false, error: 'A menu cannot be its own parent' });
      return;
    }

    const menu = await prisma.menu.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(parentId !== undefined && { parentId: parentId || null }),
      },
      include: {
        items: true,
        subMenus: true,
        parent: true,
      },
    });

    res.json({ success: true, data: menu });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update menu' });
  }
};

// Delete a menu
export const deleteMenu = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const existing = await prisma.menu.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, error: 'Menu not found' });
      return;
    }

    await prisma.menu.delete({ where: { id } });

    res.json({ success: true, message: 'Menu deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete menu' });
  }
};

// Get all menus flat list (for dropdowns)
export const getAllMenusFlat = async (req: Request, res: Response): Promise<void> => {
  try {
    const menus = await prisma.menu.findMany({
      select: { id: true, name: true, parentId: true },
      orderBy: { name: 'asc' },
    });
    res.json({ success: true, data: menus });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch menus' });
  }
};
