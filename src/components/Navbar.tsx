import { useState, useEffect } from 'react'
import { Phone } from 'lucide-react'
import { DropletIcon } from './DropletIcon'

const links = [
  { href: '#planes', label: 'Planes' },
  { href: '#incluido', label: 'Qué incluye' },
  { href: '#extras', label: 'Extras' },
  { href: '#zonas', label: 'Zonas' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 h-20 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="container h-full flex items-center justify-between">
        {/* Wordmark */}
        <a href="#" className="flex items-center gap-2 group">
          <DropletIcon className="w-6 h-6 text-[var(--primary)] group-hover:scale-110 transition-transform" />
          <span className="font-extrabold text-xl tracking-tight text-[var(--deep)]">
            Clearwater
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA / Phone */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+14805550142"
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[var(--primary)] text-white"
            aria-label="Llamar"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href="#cta"
            className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-[var(--primary)] text-white text-sm font-semibold hover:brightness-110 transition"
          >
            Solicitar presupuesto
          </a>
        </div>
      </div>
    </header>
  )
}
