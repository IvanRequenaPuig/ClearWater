const seasons = [
  {
    name: 'Primavera',
    desc: 'Abrimos la piscina, retiramos y limpiamos la cubierta, reiniciamos la química y arrancamos los equipos.',
  },
  {
    name: 'Verano',
    desc: 'Visitas semanales, mayor demanda de cloro y revisión del filtro cada mes.',
  },
  {
    name: 'Otoño',
    desc: 'Temporada de hojas. Los cestos se llenan rápido, así que mantenemos visitas semanales aunque refresque.',
  },
  {
    name: 'Invierno',
    desc: 'Horario reducido o invernaje completo, según si nadas todo el año.',
  },
]

export function Seasons() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--background)' }}>
      <div className="container">
        <h2
          className="font-extrabold text-center mb-14"
          style={{
            fontSize: 'clamp(30px, 3.6vw, 52px)',
            color: 'var(--foreground)',
          }}
        >
          Qué hacemos, y cuándo.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {seasons.map((s) => (
            <div key={s.name} className="text-center sm:text-left">
              <p
                className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-2"
                style={{ color: 'var(--primary)' }}
              >
                {s.name}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
