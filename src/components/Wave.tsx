interface WaveProps {
  position: 'top' | 'bottom'
  color: string
  flip?: boolean
}

export function Wave({ position, color, flip = false }: WaveProps) {
  const isTop = position === 'top'
  // Slightly offset paths so top and bottom never look symmetrical
  const pathTop =
    'M0,40 C120,10 240,70 360,35 C480,0 600,60 720,30 C840,0 960,55 1080,25 C1200,0 1320,50 1440,40 L1440,70 L0,70 Z'
  const pathBottom =
    'M0,30 C150,60 300,5 450,40 C600,75 750,15 900,45 C1050,75 1200,10 1440,35 L1440,0 L0,0 Z'

  return (
    <div
      className={`absolute left-0 right-0 w-full overflow-hidden leading-none ${
        isTop ? 'top-0 -translate-y-[99%]' : 'bottom-0 translate-y-[99%]'
      }`}
      style={{ height: 70 }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className={`w-full h-full ${flip ? 'scale-x-[-1]' : ''}`}
        style={{ display: 'block' }}
      >
        <path d={isTop ? pathTop : pathBottom} fill={color} />
      </svg>
    </div>
  )
}
