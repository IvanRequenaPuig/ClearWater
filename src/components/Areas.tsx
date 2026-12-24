const towns = [
  'Scottsdale',
  'Paradise Valley',
  'Tempe',
  'Mesa',
  'Chandler',
  'Gilbert',
  'Fountain Hills',
  'Cave Creek',
  'Ahwatukee',
  'Phoenix',
]

export function Areas() {
  return (
    <section id="zonas" className="py-24" style={{ backgroundColor: 'var(--background)' }}>
      <div className="container text-center">
        <h2
          className="font-extrabold mb-10"
          style={{
            fontSize: 'clamp(30px, 3.6vw, 52px)',
            color: 'var(--foreground)',
          }}
        >
          Zonas y horarios
        </h2>

        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {towns.map((t) => (
            <span
              key={t}
              className="px-4 py-2 rounded-full text-sm font-medium border border-[var(--border)] bg-white text-[var(--foreground)]"
            >
              {t}
            </span>
          ))}
        </div>

        <p className="text-[16px] text-[var(--muted-foreground)]">
          Lunes a viernes 7:00 – 17:00 · Sábados 8:00 – 13:00 · Urgencias bajo
          acuerdo
        </p>
      </div>
    </section>
  )
}
