import type { ItineraryDestination } from '../types'

export default function ItineraryMap({ locations }: { locations: ItineraryDestination[] }) {
  const tiles = [
    ['3424', '1884'], ['3425', '1884'], ['3426', '1884'],
    ['3424', '1885'], ['3425', '1885'], ['3426', '1885'],
    ['3424', '1886'], ['3425', '1886'], ['3426', '1886'],
  ]

  return (
    <div className="static-map" role="img" aria-label="Static map view of the Tagaytay itinerary area">
      <div className="map-tile-grid">
        {tiles.map(([x, y]) => (
          <img key={`${x}-${y}`} src={`https://tile.openstreetmap.org/12/${x}/${y}.png`} alt="" loading="lazy" />
        ))}
      </div>
      <div className="map-picture-shade" />
      <div className="map-place-label">Tagaytay · Cavite</div>
      <div className="static-map-stops">
        {locations.map((item, index) => (
          <a
            key={item.id}
            href={item.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className={item.day === 1 ? 'static-stop sage-stop' : 'static-stop rose-stop'}
            title={`Open ${item.name} in Google Maps`}
          >
            <span>{index + 1}</span>
            <small>{item.name}</small>
          </a>
        ))}
      </div>
      <p className="static-attribution">
        Map picture © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>
      </p>
    </div>
  )
}
