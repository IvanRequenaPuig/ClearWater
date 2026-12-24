import { motion } from 'motion/react'
import { Wave } from './Wave'

const figures = [
  {
    value: '1–3 ppm',
    label: 'Cloro libre',
    desc: 'Por debajo de uno, las algas aparecen en dos días cálidos. Por encima de cinco, pica en los ojos.',
  },
  {
    value: '7.4–7.6',
    label: 'pH',
    desc: 'Si sube, el cloro deja de funcionar por mucho que añadas.',
  },
  {
    value: '80–120 ppm',
    label: 'Alcalinidad total',
    desc: 'Es lo que evita que el pH salte después de cada tormenta.',
  },
]

export function Chemistry() {
  return (
    <section className="relative py-24" style={{ backgroundColor: 'var(--deep)' }}>
      <Wave position="top" color="var(--deep)" />
      <Wave position="bottom" color="var(--deep)" />

      <div className="container relative">
        <h2
          className="font-extrabold text-center mb-14 text-white"
          style={{ fontSize: 'clamp(30px, 3.6vw, 52px)' }}
        >
          Los tres números que importan.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {figures.map((fig, i) => (
            <motion.div
              key={fig.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
                {fig.value}
              </p>
              <p
                className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-3"
                style={{ color: 'hsl(191 84% 60%)' }}
              >
                {fig.label}
              </p>
              <p className="text-[15px] leading-relaxed text-white/75 max-w-xs mx-auto">
                {fig.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
