import { motion } from 'motion/react'
import {
  Waves,
  Brush,
  CircleDot,
  Trash2,
  Filter,
  FlaskConical,
  Settings,
  Camera,
} from 'lucide-react'

const items = [
  { icon: Waves, label: 'Recoger hojas y residuales' },
  { icon: Brush, label: 'Cepillar paredes y escalones' },
  { icon: CircleDot, label: 'Aspirar el fondo' },
  { icon: Trash2, label: 'Vaciar cestos del skimmer y bomba' },
  { icon: Filter, label: 'Contralavar el filtro' },
  { icon: FlaskConical, label: 'Analizar y equilibrar la química' },
  { icon: Settings, label: 'Revisar bomba, calentador y temporizador' },
  { icon: Camera, label: 'Enviarte un informe fotográfico' },
]

export function Includes() {
  return (
    <section id="incluido" className="py-24" style={{ backgroundColor: 'var(--card)' }}>
      <div className="container">
        <h2
          className="font-extrabold text-center mb-14"
          style={{
            fontSize: 'clamp(30px, 3.6vw, 52px)',
            color: 'var(--foreground)',
          }}
        >
          Ocho cosas, en cada visita.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'hsl(191 84% 40% / 0.12)' }}
              >
                <item.icon className="w-6 h-6 text-[var(--primary)]" strokeWidth={1.75} />
              </div>
              <p className="text-[15px] font-medium leading-snug text-[var(--foreground)]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
