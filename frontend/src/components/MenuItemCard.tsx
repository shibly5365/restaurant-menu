import { MenuItem } from '../types'
import './MenuItemCard.css'

interface MenuItemCardProps {
  item: MenuItem
  onEdit: (item: MenuItem) => void
  onDelete: (id: string) => void
}

export default function MenuItemCard({ item, onEdit, onDelete }: MenuItemCardProps) {
  const formatPrice = (price: number) => `$${price.toFixed(0)}`

  // Format name with dots like the Figma design
  const formatName = (name: string) => {
    const maxDots = 30
    const nameLen = name.length
    const priceLen = 4
    const dots = Math.max(4, maxDots - nameLen - priceLen)
    return name.toUpperCase() + '.'.repeat(dots)
  }

  return (
    <div className="menu-item-card fade-in">
      <div className="menu-item-header">
        <div className="menu-item-name-row">
          <span className="menu-item-name">{formatName(item.name)}</span>
          <span className="menu-item-price">{formatPrice(item.price)}</span>
        </div>
        {item.description && (
          <p className="menu-item-desc">{item.description}</p>
        )}
      </div>
      <div className="menu-item-actions">
        <button className="item-action-btn edit" onClick={() => onEdit(item)}>Edit</button>
        <button className="item-action-btn delete" onClick={() => onDelete(item.id)}>Delete</button>
      </div>
    </div>
  )
}
