import { useState, useEffect } from 'react'
import { Menu, CreateMenuDto } from '../types'

interface MenuModalProps {
  onClose: () => void
  onSave: (data: CreateMenuDto) => Promise<void>
  allMenus: { id: string; name: string; parentId?: string | null }[]
  editingMenu?: Menu | null
}

export default function MenuModal({ onClose, onSave, allMenus, editingMenu }: MenuModalProps) {
  const [name, setName] = useState(editingMenu?.name || '')
  const [description, setDescription] = useState(editingMenu?.description || '')
  const [parentId, setParentId] = useState(editingMenu?.parentId || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingMenu) {
      setName(editingMenu.name)
      setDescription(editingMenu.description || '')
      setParentId(editingMenu.parentId || '')
    }
  }, [editingMenu])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) { setError('Menu name is required'); return }
    setLoading(true)
    setError('')
    try {
      await onSave({
        name: name.trim(),
        description: description.trim() || undefined,
        parentId: parentId || undefined,
      })
      onClose()
    } catch {
      setError('Failed to save menu. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Filter out the editing menu itself from parent options
  const parentOptions = allMenus.filter(m => m.id !== editingMenu?.id)

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2>{editingMenu ? 'EDIT MENU' : 'ADD MENU'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Menu Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Drinks, Food, Brunch"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Brief description of this menu..."
            />
          </div>

          <div className="form-group">
            <label>Parent Menu (optional)</label>
            <select value={parentId} onChange={e => setParentId(e.target.value)}>
              <option value="">— No parent (top-level menu) —</option>
              {parentOptions.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          {error && (
            <p style={{ color: '#d4253a', fontSize: '0.85rem', marginBottom: '1rem' }}>{error}</p>
          )}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : editingMenu ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
