import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { Menu, MenuItem, CreateMenuDto, CreateMenuItemDto } from '../types'
import { menuApi, menuItemApi } from '../api'
import MenuModal from '../components/MenuModal'
import MenuItemModal from '../components/MenuItemModal'
import MenuItemCard from '../components/MenuItemCard'
import MenuTree from '../components/MenuTree'
import './MenuPage.css'

export default function MenuPage() {
  const [menus, setMenus] = useState<Menu[]>([])
  const [flatMenus, setFlatMenus] = useState<{ id: string; name: string; parentId?: string | null }[]>([])
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null)
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [itemsLoading, setItemsLoading] = useState(false)

  // Modal states
  const [showMenuModal, setShowMenuModal] = useState(false)
  const [showItemModal, setShowItemModal] = useState(false)
  const [editingMenu, setEditingMenu] = useState<Menu | null>(null)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

  // Mobile sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const fetchMenus = useCallback(async () => {
    try {
      const [all, flat] = await Promise.all([menuApi.getAll(), menuApi.getFlat()])
      setMenus(all)
      setFlatMenus(flat)
    } catch {
      toast.error('Failed to load menus')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchItems = useCallback(async (menuId: string) => {
    setItemsLoading(true)
    try {
      const data = await menuItemApi.getByMenuId(menuId)
      setItems(data)
    } catch {
      toast.error('Failed to load menu items')
    } finally {
      setItemsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMenus()
  }, [fetchMenus])

  useEffect(() => {
    if (selectedMenu) {
      fetchItems(selectedMenu.id)
    }
  }, [selectedMenu, fetchItems])

  // Menu CRUD
  const handleCreateMenu = async (data: CreateMenuDto) => {
    const created = await menuApi.create(data)
    toast.success(`Menu "${created.name}" created!`)
    await fetchMenus()
  }

  const handleUpdateMenu = async (data: CreateMenuDto) => {
    if (!editingMenu) return
    const updated = await menuApi.update(editingMenu.id, data)
    toast.success(`Menu "${updated.name}" updated!`)
    if (selectedMenu?.id === editingMenu.id) {
      setSelectedMenu(updated)
    }
    await fetchMenus()
    setEditingMenu(null)
  }

  const handleDeleteMenu = async (id: string) => {
    if (!confirm('Delete this menu and all its items? This cannot be undone.')) return
    try {
      await menuApi.delete(id)
      toast.success('Menu deleted')
      if (selectedMenu?.id === id) {
        setSelectedMenu(null)
        setItems([])
      }
      await fetchMenus()
    } catch {
      toast.error('Failed to delete menu')
    }
  }

  const handleEditMenu = (menu: Menu) => {
    setEditingMenu(menu)
    setShowMenuModal(true)
  }

  // Item CRUD
  const handleCreateItem = async (data: CreateMenuItemDto) => {
    const created = await menuItemApi.create(data)
    toast.success(`"${created.name}" added!`)
    if (selectedMenu) fetchItems(selectedMenu.id)
  }

  const handleUpdateItem = async (data: CreateMenuItemDto) => {
    if (!editingItem) return
    await menuItemApi.update(editingItem.id, data)
    toast.success('Item updated!')
    if (selectedMenu) fetchItems(selectedMenu.id)
    setEditingItem(null)
  }

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Delete this item?')) return
    try {
      await menuItemApi.delete(id)
      toast.success('Item deleted')
      if (selectedMenu) fetchItems(selectedMenu.id)
    } catch {
      toast.error('Failed to delete item')
    }
  }

  const handleSelectMenu = (menu: Menu) => {
    setSelectedMenu(menu)
    setSidebarOpen(false)
  }

  // Get breadcrumb path for selected menu
  const getBreadcrumb = (menu: Menu | null): string[] => {
    if (!menu) return []
    const path: string[] = [menu.name]
    // Could walk up parent chain if needed
    return path
  }

  return (
    <div className="menu-page">
      {/* Hero Banner */}
      <div className="menu-hero">
        <div className="menu-hero-bg" />
        <div className="menu-hero-content">
          <h1 className="menu-hero-title">MENU</h1>
          <p className="menu-hero-subtitle">
            Please take a look at our menu featuring food, drinks, and brunch. If you'd like to
            place an order, use the "Order Online" button located below the menu.
          </p>
        </div>
      </div>

      {/* Tab bar - top-level menus as tabs */}
      <div className="menu-tabs-bar">
        <div className="menu-tabs-inner">
          {loading ? (
            <div className="tabs-loading">Loading menus...</div>
          ) : menus.length === 0 ? (
            <span className="tabs-empty">No menus yet — create one!</span>
          ) : (
            menus.map(menu => (
              <button
                key={menu.id}
                className={`menu-tab ${selectedMenu?.id === menu.id ? 'active' : ''}`}
                onClick={() => handleSelectMenu(menu)}
              >
                {menu.name.toUpperCase()}
              </button>
            ))
          )}
          <button
            className="menu-tab add-tab"
            onClick={() => { setEditingMenu(null); setShowMenuModal(true) }}
            title="Add new menu"
          >
            + ADD MENU
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="menu-content">
        {/* Mobile sidebar toggle */}
        <button
          className="sidebar-toggle-mobile"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? '✕ Close' : '☰ All Menus'}
        </button>

        <div className="menu-layout">
          {/* Left Sidebar - Menu Tree */}
          <aside className={`menu-sidebar ${sidebarOpen ? 'mobile-open' : ''}`}>
            <div className="sidebar-header">
              <span className="sidebar-title">MENUS</span>
              <button
                className="sidebar-add-btn"
                onClick={() => { setEditingMenu(null); setShowMenuModal(true) }}
                title="Add menu"
              >
                +
              </button>
            </div>

            {loading ? (
              <div className="sidebar-loading">Loading...</div>
            ) : menus.length === 0 ? (
              <div className="sidebar-empty">
                <p>No menus yet</p>
                <button
                  className="btn-primary"
                  style={{ fontSize: '0.75rem', padding: '0.5rem 1rem', marginTop: '0.5rem' }}
                  onClick={() => setShowMenuModal(true)}
                >
                  Create Menu
                </button>
              </div>
            ) : (
              <MenuTree
                menus={menus}
                selectedId={selectedMenu?.id || null}
                onSelect={handleSelectMenu}
                onEdit={handleEditMenu}
                onDelete={handleDeleteMenu}
              />
            )}
          </aside>

          {/* Right Content - Items Panel */}
          <div className="menu-items-panel">
            {!selectedMenu ? (
              <div className="no-selection">
                <div className="no-selection-icon">🍽</div>
                <h3>Select a Menu</h3>
                <p>Choose a menu from the sidebar or tabs above to view and manage its items.</p>
                {menus.length === 0 && (
                  <button
                    className="btn-primary"
                    style={{ marginTop: '1.5rem' }}
                    onClick={() => setShowMenuModal(true)}
                  >
                    Create Your First Menu
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Selected menu header */}
                <div className="items-panel-header">
                  <div>
                    <div className="items-breadcrumb">
                      {getBreadcrumb(selectedMenu).map((crumb, i) => (
                        <span key={i}>
                          {i > 0 && <span className="breadcrumb-sep"> / </span>}
                          <span>{crumb}</span>
                        </span>
                      ))}
                    </div>
                    {selectedMenu.description && (
                      <p className="items-menu-desc">{selectedMenu.description}</p>
                    )}
                  </div>
                  <button
                    className="btn-primary"
                    style={{ fontSize: '0.75rem', padding: '0.6rem 1.2rem', whiteSpace: 'nowrap' }}
                    onClick={() => { setEditingItem(null); setShowItemModal(true) }}
                  >
                    + ADD ITEM
                  </button>
                </div>

                {/* Sub-menus if any */}
                {selectedMenu.subMenus && selectedMenu.subMenus.length > 0 && (
                  <div className="submenu-chips">
                    {selectedMenu.subMenus.map(sub => (
                      <button
                        key={sub.id}
                        className="submenu-chip"
                        onClick={() => handleSelectMenu(sub)}
                      >
                        {sub.name}
                        <span className="chip-count">{sub.items?.length || 0}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Menu Items */}
                <div className="items-section">
                  {itemsLoading ? (
                    <div className="items-loading">Loading items...</div>
                  ) : items.length === 0 ? (
                    <div className="items-empty">
                      <p>No items in this menu yet.</p>
                      <button
                        className="btn-primary"
                        style={{ fontSize: '0.75rem', padding: '0.5rem 1.2rem', marginTop: '1rem' }}
                        onClick={() => { setEditingItem(null); setShowItemModal(true) }}
                      >
                        Add First Item
                      </button>
                    </div>
                  ) : (
                    <div className="items-list fade-in">
                      {items.map(item => (
                        <MenuItemCard
                          key={item.id}
                          item={item}
                          onEdit={(item) => { setEditingItem(item); setShowItemModal(true) }}
                          onDelete={handleDeleteItem}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Opening Hours Section */}
      <div className="opening-hours-section">
        <div className="opening-hours-inner">
          <div className="opening-hours-label">
            <p className="oh-tagline">Be there on time.</p>
            <h3>OPENING HOURS</h3>
          </div>
          <div className="oh-times">
            <div className="oh-block">
              <p className="oh-day">MONDAY - THURSDAY</p>
              <p className="oh-time">12 PM – 12 AM</p>
            </div>
            <div className="oh-divider" />
            <div className="oh-block">
              <p className="oh-day">FRIDAY - SATURDAY</p>
              <p className="oh-time">12 PM – 01 AM</p>
            </div>
            <div className="oh-divider" />
            <div className="oh-block">
              <p className="oh-day">SUNDAY</p>
              <p className="oh-time">12 PM – 11 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Modal */}
      {showMenuModal && (
        <MenuModal
          onClose={() => { setShowMenuModal(false); setEditingMenu(null) }}
          onSave={editingMenu ? handleUpdateMenu : handleCreateMenu}
          allMenus={flatMenus}
          editingMenu={editingMenu}
        />
      )}

      {/* Menu Item Modal */}
      {showItemModal && selectedMenu && (
        <MenuItemModal
          onClose={() => { setShowItemModal(false); setEditingItem(null) }}
          onSave={editingItem ? handleUpdateItem : handleCreateItem}
          menuId={selectedMenu.id}
          menuName={selectedMenu.name}
          editingItem={editingItem}
        />
      )}
    </div>
  )
}
