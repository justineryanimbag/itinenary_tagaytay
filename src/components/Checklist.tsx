import { Plus, Trash2, Check } from 'lucide-react'
import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { ChecklistItem } from '../types'

interface Props { items: ChecklistItem[]; onChange: (items: ChecklistItem[]) => void }

export default function Checklist({ items, onChange }: Props) {
  const [custom, setCustom] = useState('')
  const completed = items.filter((item) => item.completed).length
  const percentage = items.length ? Math.round(completed / items.length * 100) : 0
  const toggle = (id: string) => onChange(items.map((item) => item.id === id ? { ...item, completed: !item.completed } : item))
  const add = () => { if (!custom.trim()) return; onChange([...items, { id: `custom-${Date.now()}`, label: custom.trim(), completed: false, category: 'Custom' }]); setCustom('') }
  const remove = (id: string) => onChange(items.filter((item) => item.id !== id))

  return (
    <section className="checklist-section" id="checklist">
      <header className="checklist-heading"><div><h2>Our little checklist</h2></div><div className="progress-ring" style={{ '--progress': `${percentage * 3.6}deg` } as CSSProperties}><span>{percentage}%</span></div></header>
      {items.length > 0 && (
        <div className="checklist-group"><h3>Our items</h3>{items.filter((item) => item.category === 'Custom').map((item) => <div className="checklist-row" key={item.id}><button className={item.completed ? 'check-row checked' : 'check-row'} onClick={() => toggle(item.id)} aria-label={`${item.completed ? 'Uncheck' : 'Check'} ${item.label}`}>{item.completed && <Check size={14} />}</button><span className={item.completed ? 'complete' : ''}>{item.label}</span><button className="delete-row" onClick={() => remove(item.id)} aria-label={`Delete ${item.label}`}><Trash2 size={14} /></button></div>)}</div>
      )}
      <div className="add-checklist"><input value={custom} onChange={(event) => setCustom(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') add() }} placeholder="Add a personal item..." aria-label="Custom checklist item" /><button onClick={add} aria-label="Add checklist item"><Plus size={16} />Add</button></div>
      <div className="transport-note"><p>Getting around by public transport</p><span>Possible transfers: Tagaytay Rotonda · Olivarez · local jeepneys · tricycles</span><small>Exact fares, routes, and schedules require confirmation locally.</small></div>
    </section>
  )
}
