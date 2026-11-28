import React, { useMemo, useState } from 'react'
import { ArrowDown, CalendarDays, Check, MapPin } from 'lucide-react'
import FloatingNav from './components/FloatingNav.jsx'
import LocationCard from './components/LocationCard.jsx'
import ItineraryMap from './components/ItineraryMap.jsx'
import BudgetCalculator from './components/BudgetCalculator.jsx'
import { itinerary } from './data.js'
import './App.css'

function DaySection({ day, checked, onToggle }) {
  const items = itinerary[day]
  const completed = items.filter((item) => checked[item.title]).length

  return (
    <section className="day-section" id={day === 1 ? 'itinerary' : undefined}>
      <header className="day-header">
        <div>
          <p className="eyebrow">Day 0{day}</p>
          <h2>{day === 1 ? 'The Ridge' : 'Art & Altitude'}</h2>
        </div>
        <div className="day-progress">
          <span>{completed} / {items.length} visited</span>
          <div><i style={{ width: `${completed / items.length * 100}%` }} /></div>
        </div>
      </header>
      <div className="location-grid">
        {items.map((item, index) => (
          <LocationCard
            key={item.title}
            item={item}
            index={index}
            checked={!!checked[item.title]}
            onToggle={() => onToggle(item.title)}
          />
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [checked, setChecked] = useState({})
  const allLocations = useMemo(() => [...itinerary[1], ...itinerary[2]], [])
  const toggle = (title) => setChecked((current) => ({ ...current, [title]: !current[title] }))

  return (
    <>
      <FloatingNav />
      <main>
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="hero-kicker"><span /> A Philippine highland escape</p>
            <h1>Tagaytay<br /><em>Weekender</em></h1>
            <div className="hero-details">
              <span><CalendarDays size={17} /> 2 days, 1 night</span>
              <span><MapPin size={17} /> Cavite, Philippines</span>
            </div>
          </div>
          <a className="hero-scroll" href="#itinerary" aria-label="Scroll to itinerary">
            <span>Explore the guide</span><ArrowDown size={18} />
          </a>
        </section>

        <div className="intro-strip">
          <p>Cool air, quiet mornings and Taal Lake on the horizon.</p>
          <div><span>2</span> curated days</div>
        </div>

        <div className="guide-layout">
          <div>
            <DaySection day={1} checked={checked} onToggle={toggle} />
            <DaySection day={2} checked={checked} onToggle={toggle} />
          </div>

          <aside className="checklist-card">
            <p className="eyebrow">Trip checklist</p>
            <h3>Ready when you are</h3>
            {allLocations.map((item) => (
              <button
                key={item.title}
                className={`checklist-item ${checked[item.title] ? 'done' : ''}`}
                onClick={() => toggle(item.title)}
              >
                <span>{checked[item.title] && <Check size={13} />}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{itinerary[1].some((dayItem) => dayItem.title === item.title) ? 'Day 01' : 'Day 02'}</small>
                </div>
              </button>
            ))}
          </aside>
        </div>

        <section className="map-section" id="map">
          <header>
            <div>
              <p className="eyebrow">Find your way</p>
              <h2>Along the ridge</h2>
            </div>
            <p>Six stops across Tagaytay’s coolest corners.</p>
          </header>
          <ItineraryMap locations={allLocations} />
        </section>

        <BudgetCalculator />

        <footer>
          <div><span>Tagaytay</span><em>Weekender</em></div>
          <p>Made for unhurried escapes.</p>
        </footer>
      </main>
    </>
  )
}
