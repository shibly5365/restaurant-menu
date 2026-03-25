import { useState } from 'react'
import { Menu } from '../types'
import './MenuTree.css'

interface MenuTreeProps {
  menus: Menu[]
  selectedId: string | null
  onSelect: (menu: Menu) => void
  onEdit: (menu: Menu) => void
  onDelete: (id: string) => void
  depth?: number
}

function MenuTreeItem({
  menu,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
  depth = 0,
}: {
  menu: Menu
  selectedId: string | null
  onSelect: (menu: Menu) => void
  onEdit: (menu: Menu) => void
  onDelete: (id: string) => void
  depth: number
}) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = menu.subMenus && menu.subMenus.length > 0

  return (
    <div className="tree-item-wrapper">
      <div
        className={`tree-item ${selectedId === menu.id ? 'selected' : ''}`}
        style={{ paddingLeft: `${1 + depth * 1.2}rem` }}
      >
        {/* Expand/Collapse toggle */}
        <span
          className="tree-toggle"
          onClick={() => hasChildren && setExpanded(!expanded)}
          style={{ visibility: hasChildren ? 'visible' : 'hidden' }}
        >
          {expanded ? '▾' : '▸'}
        </span>

        {/* Menu name */}
        <span
          className="tree-label"
          onClick={() => onSelect(menu)}
        >
          {menu.name}
        </span>

        {/* Action buttons */}
        <div className="tree-actions">
          <button
            className="tree-action-btn"
            onClick={(e) => { e.stopPropagation(); onEdit(menu) }}
            title="Edit"
          >✎</button>
          <button
            className="tree-action-btn danger"
            onClick={(e) => { e.stopPropagation(); onDelete(menu.id) }}
            title="Delete"
          >✕</button>
        </div>
      </div>

      {/* Sub-menus */}
      {hasChildren && expanded && (
        <div className="tree-children">
          {menu.subMenus.map(sub => (
            <MenuTreeItem
              key={sub.id}
              menu={sub}
              selectedId={selectedId}
              onSelect={onSelect}
              onEdit={onEdit}
              onDelete={onDelete}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function MenuTree({
  menus,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
  depth = 0,
}: MenuTreeProps) {
  if (!menus.length) return null

  return (
    <div className="menu-tree">
      {menus.map(menu => (
        <MenuTreeItem
          key={menu.id}
          menu={menu}
          selectedId={selectedId}
          onSelect={onSelect}
          onEdit={onEdit}
          onDelete={onDelete}
          depth={depth}
        />
      ))}
    </div>
  )
}
