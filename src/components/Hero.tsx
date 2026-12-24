import { motion } from 'motion/react'

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Image area */}
      <div className="relative h-[62vh] md:h-[80vh] w-full">
        <img
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1920&q=80"
          alt="Piscina residencial cristalina bajo el sol, agua azul con patrones de luz, borde de piedra ordenado"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Soft navy gradient at bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, hsl(204 62% 24% / 0.55) 0%, transparent 55%)',
          }}
        />
        {/* Caustic light layer */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(38% 26% at 30% 40%, #fff 0%, transparent 60%), radial-gradient(28% 22% at 70% 55%, #fff 0%, transparent 60%), radial-gradient(22% 30% at 52% 22%, #fff 0%, transparent 60%)',
            filter: 'blur(18px)',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '6% 10%', '0% 0%'],
            scale: [1, 1.06, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Text block — overlaps on desktop, full width below on mobile */}
      <div className="container relative -mt-32 md:-mt-48 pb-8 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="bg-white rounded-2xl p-6 md:p-10 shadow-xl max-w-2xl"
        >
          <p
            className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-3"
            style={{ color: 'var(--primary)' }}
          >
            Limpieza y mantenimiento de piscinas · Scottsdale, AZ
          </p>
          <h1
            className="font-extrabold leading-[1.02] tracking-[-0.035em] mb-4"
            style={{
              fontSize: 'clamp(44px, 6vw, 88px)',
              color: 'var(--foreground)',
            }}
          >
            Una piscina para nadar, no para cuidar.
          </h1>
          <p
            className="text-[17px] leading-[1.65] mb-8"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Servicio semanal de un equipo que te envía una foto después de cada
            visita, equilibra la química correctamente y te avisa de una bomba
            que falla antes de que falle.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#cta"
              className="inline-flex items-center px-6 py-3 rounded-full bg-[var(--primary)] text-white font-semibold hover:brightness-110 transition"
            >
              Solicitar presupuesto
            </a>
            <a
              href="tel:+14805550142"
              className="inline-flex items-center px-6 py-3 rounded-full border-2 border-[var(--border)] text-[var(--foreground)] font-semibold hover:border-[var(--primary)] hover:text-[var(--primary)] transition"
            >
              Llamar (480) 555-0142
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
