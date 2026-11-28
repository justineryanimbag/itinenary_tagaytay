import { useState } from 'react'
import { Plus, Pencil, Trash2, MapPin, Clock3, Check } from 'lucide-react'
import type { ItineraryDestination } from '../types'

interface Props { destinations: ItineraryDestination[]; onChange: (items: ItineraryDestination[]) => void; checked: Record<string, boolean>; onToggle: (id: string) => void }

export default function DayTwoPlanner({ destinations, onChange, checked, onToggle }: Props) {
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState({ name: '', time: '', description: '', mapsUrl: '', photo: '' })

  const startAdd = () => { setEditing('new'); setDraft({ name: '', time: '', description: '', mapsUrl: '', photo: '' }) }
  const startEdit = (item: ItineraryDestination) => { setEditing(item.id); setDraft({ name: item.name, time: item.time, description: item.description, mapsUrl: item.mapsUrl, photo: item.photo ?? '' }) }
  const save = () => {
    if (!draft.name.trim()) return
    if (editing === 'new') {
      onChange([...destinations, { id: `custom-${Date.now()}`, day: 2, name: draft.name.trim(), time: draft.time || 'Suggested time', description: draft.description || 'Details to be planned.', mapsUrl: draft.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(draft.name)}`, photo: draft.photo || undefined, place: 'Tagaytay — location to confirm', activity: 'To be planned.', duration: 'Adjustable', transportation: 'Public transportation details require confirmation.' }])
    } else {
      onChange(destinations.map((item) => item.id === editing ? { ...item, ...draft, name: draft.name.trim(), time: draft.time || 'Suggested time', description: draft.description || 'Details to be planned.', photo: draft.photo || undefined } : item))
    }
    setEditing(null)
  }
  const remove = (id: string) => onChange(destinations.filter((item) => item.id !== id))

  return (
    <section className="day-two" id="day-2">
      <header className="day-heading"><div><p className="eyebrow">Day 02 · December 6, 2026</p><h2>A Slow Morning Together</h2></div><span className="planning-badge">Still unfolding</span></header>
      <div className="day-two-grid">
        {destinations.map((item) => (
          <article className="planned-card" key={item.id}>
            {item.photo && <img src={item.photo} alt={item.name} onError={(event) => { event.currentTarget.style.display = 'none' }} />}
            <div className="planned-card-copy"><div className="planned-top"><span><Clock3 size={14} />{item.time}</span><button className={checked[item.id] ? 'mini-check checked' : 'mini-check'} onClick={() => onToggle(item.id)} aria-label={`Mark ${item.name} complete`}>{checked[item.id] && <Check size={14} />}</button></div><h3>{item.name}</h3><p>{item.description}</p><div className="card-actions"><button onClick={() => startEdit(item)}><Pencil size={13} />Edit</button><button onClick={() => remove(item.id)}><Trash2 size={13} />Remove</button>{item.mapsUrl && <a href={item.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={13} />Directions</a>}</div></div>
          </article>
        ))}
        <article className="coming-soon-card"><span>02</span><p>More memories to be planned...</p><small>Add the places you want to discover together.</small></article>
        {destinations.length < 4 && <button className="add-placeholder" onClick={startAdd}><Plus />Add Destination</button>}
      </div>
      <div className="departure-note"><span>Departure</span><p>Flexible — to be planned.</p></div>

      {editing && <div className="editor-backdrop"><form className="destination-editor" onSubmit={(event) => { event.preventDefault(); save() }}><header><div><p className="eyebrow">Day 02</p><h3>{editing === 'new' ? 'Add destination' : 'Edit destination'}</h3></div><button type="button" onClick={() => setEditing(null)}>×</button></header><label>Destination name<input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required /></label><label>Visit time<input type="time" value={/^\d{2}:\d{2}$/.test(draft.time) ? draft.time : ''} onChange={(event) => setDraft({ ...draft, time: event.target.value })} /></label><label>Description<textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} /></label><label>Google Maps link<input type="url" value={draft.mapsUrl} onChange={(event) => setDraft({ ...draft, mapsUrl: event.target.value })} /></label><label>Optional photo URL<input type="url" value={draft.photo} onChange={(event) => setDraft({ ...draft, photo: event.target.value })} /></label><button className="save-button" type="submit">Save destination</button></form></div>}
    </section>
  )
}
