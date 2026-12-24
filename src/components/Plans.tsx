import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { Wave } from './Wave'
import clsx from 'clsx'

const plans = [
  {
    id: 'fortnightly',
    name: 'Quincenal',
    price: '36 $',
    period: 'por visita',
    popular: false,
    features: [
      'Recoger hojas y residuales',
      'Química analizada y equilibrada',
      'Cestos vaciados',
      'Informe fotográfico tras cada visita',
      'Sin contrato, cancela cuando quieras',
    ],
  },
  {
    id: 'weekly',
    name: 'Semanal',
    price: '29 $',
    period: 'por visita',
    popular: true,
    badge: 'MÁS POPULAR',
    features: [
      'Todo lo del plan quincenal',
      'Contralavado del filtro según necesidad',
      'Revisión de equipos en cada visita',
      'Prioridad en reservas de reparaciones',
      'Productos químicos incluidos',
    ],
  },
  {
    id: 'openclose',
    name: 'Apertura y cierre',
    price: '240 $',
    period: 'por temporada',
    popular: false,
    features: [
      'Apertura de primavera y cierre de invierno',
      'Colocación y retirada de la cubierta',
      'Reinicio completo de la química',
      'Inspección de equipos',
      'Ideal para segundas residencias',
    ],
  },
]

export function Plans() {
  return (
    <section id="planes" className="relative py-24" style={{ backgroundColor: 'var(--background)' }}>
      <div className="relative">
        <div
          className="absolute left-0 right-0 -top-[70px] h-[70px]"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <Wave position="bottom" color="var(--background)" />
        </div>
      </div>

      <div className="container relative">
        <h2
          className="font-extrabold text-center mb-14"
          style={{
            fontSize: 'clamp(30px, 3.6vw, 52px)',
            color: 'var(--foreground)',
          }}
        >
          Tres formas de no volver a pensar en ello.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={clsx(
                'relative rounded-2xl p-7 flex flex-col overflow-hidden group',
                plan.popular
                  ? 'bg-[var(--primary)] text-white order-first md:order-none'
                  : 'bg-white border border-[var(--border)] text-[var(--foreground)]',
                plan.id === 'weekly' ? 'md:scale-[1.02] md:shadow-lg' : ''
              )}
            >
              <div
                className={clsx(
                  'pointer-events-none absolute inset-x-0 bottom-0 h-0 opacity-0 group-hover:h-full group-hover:opacity-100 transition-all duration-[400ms] ease-out',
                )}
                style={{
                  background: plan.popular
                    ? 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255,255,255,0.25) 0%, transparent 70%)'
                    : 'radial-gradient(ellipse 80% 60% at 50% 100%, hsl(191 84% 40% / 0.18) 0%, transparent 70%)',
                }}
              />

              {plan.badge && (
                <span className="absolute top-4 right-4 text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white/20">
                  {plan.badge}
                </span>
              )}

              <p
                className={clsx(
                  'text-[12px] font-semibold uppercase tracking-[0.12em] mb-2',
                  plan.popular ? 'text-white/80' : 'text-[var(--muted-foreground)]'
                )}
              >
                {plan.name}
              </p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                <span
                  className={clsx(
                    'text-sm',
                    plan.popular ? 'text-white/70' : 'text-[var(--muted-foreground)]'
                  )}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] leading-snug">
                    <Check
                      className={clsx(
                        'w-4 h-4 mt-0.5 shrink-0',
                        plan.popular ? 'text-white' : 'text-[var(--primary)]'
                      )}
                      strokeWidth={2.5}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={clsx(
                  'inline-flex justify-center items-center py-3 rounded-full font-semibold text-sm transition',
                  plan.popular
                    ? 'bg-white text-[var(--primary)] hover:bg-white/90'
                    : 'bg-[var(--primary)] text-white hover:brightness-110'
                )}
              >
                Solicitar presupuesto
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
