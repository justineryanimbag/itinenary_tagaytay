import { MapPinned, Heart, Images, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function FloatingNav() {
  const [open, setOpen] = useState(false)
  const items = [
    { href: '#road-to-tagaytay', label: 'Our Ride', icon: Heart },
    { href: '#day-1', label: 'Day 1', icon: Heart },
    { href: '#day-2', label: 'Day 2', icon: Heart },
    { href: '#map', label: 'Map', icon: MapPinned },
    { href: '#gallery', label: 'Gallery', icon: Images }
  ]
  return (
    <>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href="#home" className="nav-monogram">S</a>
        <button onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        {open && <div className="mobile-menu">{items.map(({ href, label }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</div>}
      </nav>
      <nav className="floating-nav" aria-label="Primary navigation">
        {items.map(({ href, label, icon: Icon }) => <a key={href} href={href}><Icon size={15} /><span>{label}</span></a>)}
      </nav>
    </>
  )
}
