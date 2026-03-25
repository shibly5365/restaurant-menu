import axios from 'axios';
import { Menu, MenuItem, CreateMenuDto, CreateMenuItemDto, UpdateMenuDto, UpdateMenuItemDto, ApiResponse } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Menu API
export const menuApi = {
  getAll: async (): Promise<Menu[]> => {
    const res = await api.get<ApiResponse<Menu[]>>('/menus');
    return res.data.data || [];
  },

  getFlat: async (): Promise<{ id: string; name: string; parentId?: string | null }[]> => {
    const res = await api.get<ApiResponse<{ id: string; name: string; parentId?: string | null }[]>>('/menus/flat');
    return res.data.data || [];
  },

  getById: async (id: string): Promise<Menu> => {
    const res = await api.get<ApiResponse<Menu>>(`/menus/${id}`);
    return res.data.data!;
  },

  create: async (data: CreateMenuDto): Promise<Menu> => {
    const res = await api.post<ApiResponse<Menu>>('/menus', data);
    return res.data.data!;
  },

  update: async (id: string, data: UpdateMenuDto): Promise<Menu> => {
    const res = await api.put<ApiResponse<Menu>>(`/menus/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/menus/${id}`);
  },
};

// Menu Items API
export const menuItemApi = {
  getByMenuId: async (menuId: string): Promise<MenuItem[]> => {
    const res = await api.get<ApiResponse<MenuItem[]>>(`/menu-items/menu/${menuId}`);
    return res.data.data || [];
  },

  create: async (data: CreateMenuItemDto): Promise<MenuItem> => {
    const res = await api.post<ApiResponse<MenuItem>>('/menu-items', data);
    return res.data.data!;
  },

  update: async (id: string, data: UpdateMenuItemDto): Promise<MenuItem> => {
    const res = await api.put<ApiResponse<MenuItem>>(`/menu-items/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/menu-items/${id}`);
  },
};
