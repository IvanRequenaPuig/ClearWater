const services = [
  { name: 'Recuperación de piscina verde', price: 'desde 280 $' },
  { name: 'Limpieza profunda y desmontaje del filtro', price: '145 $' },
  { name: 'Servicio de calentador', price: '165 $' },
  { name: 'Detección de fugas', price: '220 $' },
  { name: 'Sustitución de cubierta', price: 'presupuesto' },
  { name: 'Invernaje', price: '180 $' },
]

export function Extras() {
  return (
    <section id="extras" className="py-24" style={{ backgroundColor: 'var(--background)' }}>
      <div className="container max-w-3xl">
        <h2
          className="font-extrabold text-center mb-12"
          style={{
            fontSize: 'clamp(30px, 3.6vw, 52px)',
            color: 'var(--foreground)',
          }}
        >
          Cuando hace falta algo más que una limpieza.
        </h2>

        <ul className="divide-y divide-[var(--border)]">
          {services.map((s) => (
            <li
              key={s.name}
              className="flex items-center justify-between py-5 gap-4"
            >
              <span className="text-[17px] font-medium text-[var(--foreground)]">
                {s.name}
              </span>
              <span
                className="text-[12px] font-semibold uppercase tracking-[0.12em] shrink-0"
                style={{ color: 'var(--primary)' }}
              >
                {s.price}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
