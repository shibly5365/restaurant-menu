export interface MenuItem {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  menuId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Menu {
  id: string;
  name: string;
  description?: string | null;
  parentId?: string | null;
  parent?: Menu | null;
  subMenus: Menu[];
  items: MenuItem[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface CreateMenuDto {
  name: string;
  description?: string;
  parentId?: string;
}

export interface CreateMenuItemDto {
  name: string;
  description?: string;
  price: number;
  menuId: string;
}

export interface UpdateMenuDto {
  name?: string;
  description?: string;
  parentId?: string | null;
}

export interface UpdateMenuItemDto {
  name?: string;
  description?: string;
  price?: number;
  menuId?: string;
}
