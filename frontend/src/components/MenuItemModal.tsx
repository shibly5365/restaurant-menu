import { useState, useEffect } from 'react'
import { MenuItem, CreateMenuItemDto } from '../types'

interface MenuItemModalProps {
  onClose: () => void
  onSave: (data: CreateMenuItemDto) => Promise<void>
  menuId: string
  menuName: string
  editingItem?: MenuItem | null
}

export default function MenuItemModal({
  onClose, onSave, menuId, menuName, editingItem
}: MenuItemModalProps) {
  const [name, setName] = useState(editingItem?.name || '')
  const [description, setDescription] = useState(editingItem?.description || '')
  const [price, setPrice] = useState(editingItem?.price?.toString() || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name)
      setDescription(editingItem.description || '')
      setPrice(editingItem.price.toString())
    }
  }, [editingItem])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) { setError('Item name is required'); return }
    if (!price || isNaN(Number(price)) || Number(price) < 0) {
      setError('Valid price is required')
      return
    }
    setLoading(true)
    setError('')
    try {
      await onSave({
        name: name.trim(),
        description: description.trim() || undefined,
        price: parseFloat(price),
        menuId,
      })
      onClose()
    } catch {
      setError('Failed to save item. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2>{editingItem ? 'EDIT ITEM' : 'ADD MENU ITEM'}</h2>
        <p style={{ color: '#9a9a9a', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
          Adding to: <span style={{ color: '#c9a84c' }}>{menuName}</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Fire Cracker Salmon"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Brief description of this item..."
            />
          </div>

          <div className="form-group">
            <label>Price ($) *</label>
            <input
              type="number"
              value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </div>

          {error && (
            <p style={{ color: '#d4253a', fontSize: '0.85rem', marginBottom: '1rem' }}>{error}</p>
          )}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : editingItem ? 'Update' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
