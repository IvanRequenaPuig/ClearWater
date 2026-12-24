import { motion } from 'motion/react'

export function GreenRescue() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--card)' }}>
      <div className="container">
        <h2
          className="font-extrabold text-center mb-4"
          style={{
            fontSize: 'clamp(30px, 3.6vw, 52px)',
            color: 'var(--foreground)',
          }}
        >
          Verde el viernes, azul el martes.
        </h2>
        <p
          className="text-center text-[17px] leading-[1.65] max-w-2xl mx-auto mb-12"
          style={{ color: 'var(--muted-foreground)' }}
        >
          Una piscina abandonada suele necesitar tres visitas: un tratamiento de
          choque y limpieza del filtro el primer día, un aspirado intensivo el
          tercer día y un equilibrado final. Presupuestamos un precio fijo tras
          ver una foto y no cobramos de más si tarda más de lo previsto.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl overflow-hidden aspect-[4/3]"
          >
            <img
              src="https://images.unsplash.com/photo-1623718649591-311775a30c43?auto=format&fit=crop&w=800&q=80"
              alt="Piscina abandonada llena de algas verdes"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
              Antes
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="relative rounded-2xl overflow-hidden aspect-[4/3]"
          >
            <img
              src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
              alt="Misma piscina restaurada con agua azul cristalina"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-[var(--primary)] text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
              Después
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
