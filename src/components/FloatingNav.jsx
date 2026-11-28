import React from 'react'
import { Map, CalendarDays, WalletCards } from 'lucide-react'

export default function FloatingNav() {
  const items = [
    { href: '#itinerary', label: 'Itinerary', icon: CalendarDays },
    { href: '#map', label: 'Map', icon: Map },
    { href: '#budget', label: 'Budget', icon: WalletCards },
  ]
  return (
    <nav className="floating-nav" aria-label="Page navigation">
      {items.map(({ href, label, icon: Icon }) => (
        <a key={href} href={href}>
          <Icon size={16} strokeWidth={1.8} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
