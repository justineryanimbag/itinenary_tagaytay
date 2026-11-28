import { useMemo, useState } from 'react'
import { ArrowDown, ChevronDown, MapPin, Clock3, Navigation, Bus, Heart } from 'lucide-react'
import FloatingNav from './components/FloatingNav.tsx'
import ItineraryMap from './components/ItineraryMap.tsx'
import PhotoGallery from './components/PhotoGallery.tsx'
import DayTwoPlanner from './components/DayTwoPlanner.tsx'
import PreTripJourney from './components/PreTripJourney.tsx'
import { dayOneDestinations, defaultDayTwo } from './data.ts'
import { useLocalStorage } from './hooks'
import type { ItineraryDestination } from './types'

export default function App() {
  const [dayOneChecked, setDayOneChecked] = useLocalStorage<Record<string, boolean>>('somewhere-tagaytay-day1-progress', {})
  const [dayTwoChecked, setDayTwoChecked] = useLocalStorage<Record<string, boolean>>('somewhere-tagaytay-day2-progress', {})
  const [dayTwo, setDayTwo] = useLocalStorage<ItineraryDestination[]>('somewhere-tagaytay-day2-destinations', defaultDayTwo)
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({})

  const allDestinations = useMemo(() => [...dayOneDestinations, ...dayTwo], [dayTwo])
  const dayOneComplete = dayOneDestinations.filter((item) => dayOneChecked[item.id]).length

  return <>
    <FloatingNav />
    <main>
      <section className="hero" id="home">
        <div className="hero-photo" />
        <div className="hero-wash" />
        <div className="hero-copy">
          <p className="hero-kicker"><span /> December 4–6, 2026 · Tagaytay, Philippines</p>
          <h1>Somewhere<br/><em>in Tagaytay</em></h1>
          <p className="hero-subtitle">A little adventure, just the two of us.</p>
          <a className="explore-button" href="#day-1">Explore Our Itinerary <ArrowDown size={16} /></a>
        </div>
        <div className="hero-note"><Heart size={15} /><span>2 days<br/><small>Couple trip</small></span></div>
      </section>

      <PreTripJourney />

      <section className="day-one" id="day-1">
        <header className="day-heading"><div><p className="eyebrow">Day 01 · December 5, 2026</p><h2>Views, Prayers &amp;<br/>Coffee Dates</h2></div><p>From a cozy breakfast among the pine trees to an afternoon overlooking Taal Lake.</p></header>
        <div className="suggestion-note"><span>Adjustable suggestions</span><div><i style={{ width: `${dayOneComplete / dayOneDestinations.length * 100}%`}}/></div><small>{dayOneComplete} of {dayOneDestinations.length} moments enjoyed</small></div>

        <div className="timeline">
          {dayOneDestinations.map((item, index) => <article className="timeline-item" key={item.id}>
            <div className="timeline-time"><time>{item.time}</time><span>{index + 1}</span></div>
            <div className="timeline-photo"><img src={item.photo} alt={item.name} loading="lazy" onError={(event) => { event.currentTarget.src = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80' }}/></div>
            <div className="timeline-copy">
              <div className="timeline-top"><p>{item.activity}</p><button className={dayOneChecked[item.id] ? 'completion-check checked' : 'completion-check'} onClick={() => setDayOneChecked((current) => ({ ...current, [item.id]: !current[item.id] }))} aria-label={`${dayOneChecked[item.id] ? 'Unmark' : 'Mark'} ${item.name}`}><span>{dayOneChecked[item.id] ? '✓' : ''}</span></button></div>
              <h3>{item.name}</h3><p className="description">{item.description}</p>
              <div className="timeline-meta"><span><Clock3 size={14}/>{item.duration}</span><span><MapPin size={14}/>{item.place}</span></div>
              <div className={`details ${openDetails[item.id] ? 'open' : ''}`}><div><Bus size={15}/><p><strong>Getting there</strong>{item.transportation}</p></div></div>
              <div className="timeline-actions"><button onClick={() => setOpenDetails((current) => ({ ...current, [item.id]: !current[item.id] }))}><ChevronDown size={15}/>Details</button><a href={item.mapsUrl} target="_blank" rel="noreferrer"><Navigation size={15}/>Directions</a></div>
            </div>
          </article>)}
        </div>
      </section>

      <DayTwoPlanner destinations={dayTwo} onChange={setDayTwo} checked={dayTwoChecked} onToggle={(id) => setDayTwoChecked((current) => ({ ...current, [id]: !current[id] }))}/>

      <section className="map-section" id="map">
        <header className="section-heading"><div><p className="eyebrow">Two days, one direction</p><h2>Our little map</h2></div><p>Day 01 moments in sage · Day 02 moments in rose.</p></header>
        <div className="map-layout"><div className="map-list"><p>Destination notes</p>{allDestinations.map((item, index) => <div key={item.id}><span className={item.day === 1 ? 'sage' : 'rose'}>{index + 1}</span><div><small>Day {item.day}</small><strong>{item.name}</strong><a href={item.mapsUrl} target="_blank" rel="noreferrer">Google Maps</a></div></div>)}</div><ItineraryMap locations={allDestinations}/></div>
      </section>

      <PhotoGallery destinations={allDestinations}/>

      <footer><div><p>Somewhere</p><em>in Tagaytay</em></div><span>December 4–6, 2026 · Just the two of us</span></footer>
    </main>
  </>
}
