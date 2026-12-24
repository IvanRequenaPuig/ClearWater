import { Star } from 'lucide-react'

const reviews = [
  {
    quote:
      'Detectaron un sello de bomba que fallaba antes de que inundara la zona de equipos. Me ahorraron varios miles de dólares.',
    name: 'Denise',
    town: 'North Scottsdale',
    plan: 'PLAN SEMANAL',
  },
  {
    quote:
      'La foto después de cada visita es un detalle pequeño y es la razón por la que confío en ellos.',
    name: 'Aaron',
    town: 'Paradise Valley',
    plan: 'PLAN SEMANAL',
  },
  {
    quote:
      'Heredamos un pantano verde al comprar la casa. Azul en cinco días.',
    name: 'Los Mercer',
    town: 'Tempe',
    plan: 'RECUPERACIÓN PISCINA VERDE',
  },
]

export function Reviews() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--card)' }}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-[var(--background)] rounded-2xl p-7 border border-[var(--border)] flex flex-col"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[var(--primary)] text-[var(--primary)]"
                  />
                ))}
              </div>
              <p className="text-[16px] leading-relaxed text-[var(--foreground)] mb-6 flex-1">
                “{r.quote}”
              </p>
              <div>
                <p className="font-semibold text-[var(--foreground)]">
                  {r.name}, {r.town}
                </p>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] mt-1"
                  style={{ color: 'var(--primary)' }}
                >
                  {r.plan}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
