import { DropletIcon } from './DropletIcon'

const links = [
  { href: '#planes', label: 'Planes' },
  { href: '#incluido', label: 'Qué incluye' },
  { href: '#extras', label: 'Extras' },
  { href: '#zonas', label: 'Zonas' },
  { href: '#cta', label: 'Contacto' },
]

export function Footer() {
  return (
    <footer className="py-16 bg-white border-t border-[var(--border)]">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <DropletIcon className="w-5 h-5 text-[var(--primary)]" />
              <span className="font-extrabold text-lg text-[var(--deep)]">
                CLEARWATER
              </span>
            </a>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              Servicio de limpieza y mantenimiento de piscinas residenciales en
              el área de Scottsdale, AZ.
            </p>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] mb-4">
              Navegación
            </p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[15px] text-[var(--foreground)] hover:text-[var(--primary)] transition"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] mb-4">
              Contacto
            </p>
            <ul className="space-y-2 text-[15px] text-[var(--foreground)]">
              <li>
                <a href="tel:+14805550142" className="hover:text-[var(--primary)]">
                  (480) 555-0142
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@clearwaterpool.com"
                  className="hover:text-[var(--primary)]"
                >
                  hola@clearwaterpool.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] mb-4">
              Certificaciones
            </p>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              Licencia ROC 341882 · Afianzado y asegurado · Técnicos certificados
              CPO
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--muted-foreground)]">
          © 2026 Clearwater Pool Service. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
