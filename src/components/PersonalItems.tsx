import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { ChecklistItem } from '../types'

interface Props {
  items: ChecklistItem[]
  onChange: (items: ChecklistItem[]) => void
}

export default function PersonalItems({ items, onChange }: Props) {
  const [item, setItem] = useState('')

  const addItem = () => {
    const label = item.trim()
    if (!label) return
    onChange([...items, {
      id: `personal-${Date.now()}`,
      label,
      completed: false,
      category: 'Custom'
    }])
    setItem('')
  }

  const removeItem = (id: string) => {
    onChange(items.filter((personalItem) => personalItem.id !== id))
  }

  return (
    <section className="personal-items" id="personal-items">
      <div className="personal-heading">
        <p className="eyebrow">For the journey</p>
        <h2>Personal items</h2>
      </div>

      {items.length > 0 && (
        <div className="personal-list">
          {items.map((personalItem) => (
            <div className="personal-row" key={personalItem.id}>
              <span>{personalItem.label}</span>
              <button
                type="button"
                onClick={() => removeItem(personalItem.id)}
                aria-label={`Delete ${personalItem.label}`}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="personal-add">
        <input
          value={item}
          onChange={(event) => setItem(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') addItem() }}
          placeholder="Add a personal item..."
          aria-label="Personal item"
        />
        <button type="button" onClick={addItem} aria-label="Add personal item">
          <Plus size={16} /> Add
        </button>
      </div>
    </section>
  )
}
