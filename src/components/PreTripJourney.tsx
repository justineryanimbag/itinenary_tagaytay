import { Building2, BusFront, Clock3, House, MapPin, Navigation, TramFront } from 'lucide-react'
import { useLocalStorage } from '../hooks'

interface JourneyStop {
  id: string
  title: string
  time: string
  duration: string
  transport: string
  description: string
  icon: 'building' | 'bus' | 'train' | 'pin' | 'ride' | 'home'
  mapsUrl: string
  verified: boolean
}

const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

const initialStops: JourneyStop[] = [
  { id: 'start', title: 'Bonifacio Technology Center', time: 'Around 6:00 PM', duration: 'Starting point', transport: 'Public transportation', description: 'Starting point of our journey.', icon: 'building', mapsUrl: maps('Bonifacio Technology Center Taguig City'), verified: true },
  { id: 'pitx', title: 'PITX', time: 'Estimate to confirm', duration: 'Estimate: 45–75 min plus traffic', transport: 'Public ride to PITX', description: 'Travel from Bonifacio Technology Center to PITX. Possible public transportation options should be checked before departure.', icon: 'ride', mapsUrl: maps('PITX Paranaque'), verified: false },
  { id: 'bus', title: 'Bus ride to Tagaytay', time: 'Estimate to confirm', duration: 'Estimate: 2–3 hrs plus traffic and waiting', transport: 'Bus to Tagaytay', description: 'At PITX, confirm the bus route, Tagaytay destination sign, operating schedule, fare, and current boarding point before boarding.', icon: 'bus', mapsUrl: maps('PITX bus terminal Tagaytay'), verified: false },
  { id: 'olivarez', title: 'Olivarez Station, Tagaytay', time: 'Estimate to confirm', duration: '1 stop / arrival estimate', transport: 'Get off the bus', description: 'Alight at Olivarez Station and confirm the exact stop with the bus driver or conductor.', icon: 'pin', mapsUrl: maps('Olivarez Tagaytay'), verified: false },
  { id: 'ride', title: 'Ride to Cool Residences, Tower A', time: 'Estimate to confirm', duration: 'Estimate: 15–30 min', transport: 'Tricycle or available public ride', description: 'From Olivarez, find a suitable local ride. Tricycle availability and fares must be confirmed locally.', icon: 'train', mapsUrl: maps('Cool Residences Tower A Tagaytay'), verified: false },
  { id: 'arrival', title: 'Cool Residences, Tower A', time: 'Estimate to confirm', duration: 'Final destination', transport: 'Staycation arrival', description: "We've arrived! Time to relax and get ready for our Tagaytay adventure.", icon: 'home', mapsUrl: maps('Cool Residences Tower A Tagaytay'), verified: false }
]

const IconFor = ({ type }: { type: JourneyStop['icon'] }) => {
  if (type === 'building') return <Building2 size={18} />
  if (type === 'bus') return <BusFront size={18} />
  if (type === 'train') return <TramFront size={18} />
  if (type === 'home') return <House size={18} />
  if (type === 'pin') return <MapPin size={18} />
  return <Navigation size={18} />
}

export default function PreTripJourney() {
  const [stops, setStops] = useLocalStorage<JourneyStop[]>('somewhere-tagaytay-pretrip-estimates', initialStops)

  const updateStop = (id: string, field: 'time' | 'duration', value: string) => {
    setStops((current) => current.map((stop) => stop.id === id ? { ...stop, [field]: value } : stop))
  }

  return (
    <section className="pretrip-section" id="road-to-tagaytay">
      <header className="pretrip-heading">
        <div>
          <p className="eyebrow">December 4, 2026 · The journey begins</p>
          <h2>The Road to Tagaytay</h2>
        </div>
        <p>A little ride, a little adventure, and a destination waiting for two.</p>
      </header>

      <div className="travel-summary">
        <span><Clock3 size={15} /> Departure around 6:00 PM</span>
        <span><Building2 size={15} /> Bonifacio Technology Center</span>
        <span><House size={15} /> Cool Residences, Tower A</span>
      </div>

      <div className="travel-timeline">
        {stops.map((stop, index) => (
          <article className={stop.id === 'arrival' ? 'travel-stop arrival-stop' : 'travel-stop'} key={stop.id}>
            <div className="travel-marker"><span>{index === stops.length - 1 ? <House size={16} /> : index + 1}</span></div>
            <div className="travel-card">
              <div className="travel-card-top">
                <div className="travel-stop-icon"><IconFor type={stop.icon} /></div>
                <div>
                  <small>{index === 0 ? 'Stop 1 · Departure' : stop.id === 'arrival' ? 'Final destination' : `Stop ${index + 1}`}</small>
                  <h3>{stop.title}</h3>
                </div>
              </div>

              <p>{stop.description}</p>
              <div className="travel-method"><BusFront size={14} /><strong>{stop.transport}</strong></div>

              <div className="travel-estimates">
                <label>
                  <span>Arrival / stop time</span>
                  <input value={stop.time} onChange={(event) => updateStop(stop.id, 'time', event.target.value)} aria-label={`Edit ${stop.title} time`} />
                </label>
                <label>
                  <span>Travel duration</span>
                  <input value={stop.duration} onChange={(event) => updateStop(stop.id, 'duration', event.target.value)} aria-label={`Edit ${stop.title} duration`} />
                </label>
              </div>

              {!stop.verified && <div className="estimate-note">Estimated details — confirm schedules, fares, waiting time, and traffic locally.</div>}
              <a className="travel-directions" href={stop.mapsUrl} target="_blank" rel="noreferrer"><Navigation size={15} />{stop.id === 'arrival' ? 'View staycation on Google Maps' : 'Open Google Maps directions'}</a>
            </div>
          </article>
        ))}
      </div>

      <div className="travel-buffer"><Clock3 size={16} /><p><strong>Give yourselves a little buffer.</strong><span>Allow extra time for traffic, queues, waiting at PITX, and finding a ride in Tagaytay.</span></p></div>
    </section>
  )
}
