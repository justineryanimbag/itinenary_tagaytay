import { useState } from 'react'
import { X } from 'lucide-react'
import type { ItineraryDestination } from '../types'

export default function PhotoGallery({ destinations }: { destinations: ItineraryDestination[] }) {
  const [lightbox, setLightbox] = useState<ItineraryDestination | null>(null)
  return (
    <>
      <section className="gallery-section" id="gallery">
        <header className="section-heading"><div><p className="eyebrow">A little keepsake</p><h2>Scenes from the ridge</h2></div><p>Postcards we’re planning to bring home.</p></header>
        <div className="masonry">
          {destinations.map((item, index) => (
            <button key={item.id} className={`gallery-card gallery-${index % 5}`} onClick={() => setLightbox(item)} aria-label={`View ${item.name} photo`}>
              <img src={item.photo} alt={item.name} loading="lazy" onError={(event) => { event.currentTarget.src = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80' }} />
              <span><small>Day {item.day}</small><strong>{item.name}</strong></span>
            </button>
          ))}
        </div>
      </section>
      {lightbox && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview" onClick={() => setLightbox(null)}>
        <button onClick={() => setLightbox(null)} aria-label="Close photo"><X /></button>
        <figure onClick={(event) => event.stopPropagation()}>
          <img src={lightbox.photo} alt={lightbox.name} />
          <figcaption><small>Day {lightbox.day}</small>{lightbox.name}</figcaption>
        </figure>
      </div>}
    </>
  )
}
