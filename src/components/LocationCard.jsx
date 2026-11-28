import React from 'react'
import { Clock3, MapPin, Check } from 'lucide-react'

export default function LocationCard({ item, index, checked, onToggle }) {
  return (
    <article className="location-card">
      <div className="location-index">0{index + 1}</div>
      <div className="location-photo">
        <img src={item.image} alt={item.title} />
        <span className="type-tag">{item.type}</span>
      </div>
      <div className="location-copy">
        <div className="time-row">
          <time>{item.time}</time>
          <button className={`check-button ${checked ? 'checked' : ''}`} onClick={onToggle} aria-label={`${checked ? 'Unmark' : 'Mark'} ${item.title}`}>
            {checked && <Check size={16} />}
          </button>
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="location-meta">
          <span><MapPin size={14} /> {item.place}</span>
          <span><Clock3 size={14} /> {item.duration}</span>
        </div>
      </div>
    </article>
  )
}
