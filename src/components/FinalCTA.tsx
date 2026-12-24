import { Wave } from './Wave'

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative py-24"
      style={{ backgroundColor: 'var(--primary)' }}
    >
      <Wave position="top" color="var(--primary)" />
      <Wave position="bottom" color="var(--primary)" />

      <div className="container relative text-center text-white">
        <h2
          className="font-extrabold mb-4"
          style={{ fontSize: 'clamp(30px, 3.6vw, 52px)' }}
        >
          Presupuesto en aproximadamente un minuto.
        </h2>
        <p className="text-[17px] leading-relaxed opacity-90 max-w-xl mx-auto mb-8">
          Envíanos una foto de tu piscina y te devolvemos un precio semanal fijo.
        </p>
        <p className="text-2xl font-extrabold tracking-tight mb-6">
          (480) 555-0142
        </p>
        <a
          href="mailto:hola@clearwaterpool.com"
          className="inline-flex items-center px-8 py-3.5 rounded-full bg-white text-[var(--primary)] font-semibold hover:bg-white/90 transition"
        >
          Solicitar presupuesto
        </a>
      </div>
    </section>
  )
}
