import React from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useEffect } from 'react'

const markerIcon = new L.DivIcon({
  className: 'custom-map-marker',
  html: '<span></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
})

function MapBounds({ locations }) {
  const map = useMap()
  useEffect(() => {
    if (locations.length) {
      map.fitBounds(locations.map((item) => item.coordinates), { padding: [35, 35], maxZoom: 13 })
    }
  }, [locations, map])
  return null
}

export default function ItineraryMap({ locations }) {
  return (
    <div className="map-shell">
      <MapContainer center={[14.115, 120.96]} zoom={11} scrollWheelZoom={false} aria-label="Tagaytay itinerary map">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MapBounds locations={locations} />
        {locations.map((item, index) => (
          <Marker key={item.title} position={item.coordinates} icon={markerIcon}>
            <Popup>
              <strong>{index + 1}. {item.title}</strong><br />{item.place}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
