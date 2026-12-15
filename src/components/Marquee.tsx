import { useState } from 'react'
import { PauseIcon, PlayIcon, StarFourIcon } from './Icons'

const marqueeItems = [
  { text: 'MONACO STUDIO', accent: true },
  { text: 'EDICIONES LIMITADAS', accent: false },
  { text: 'ENVÍOS NACIONALES', accent: true },
  { text: 'DISEÑO URBANO', accent: false },
] as const

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  const sequence = [...marqueeItems, ...marqueeItems]

  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {sequence.map((item, index) => (
        <span key={`${item.text}-${index}`} className="marquee-item">
          <span className={item.accent ? 'text-chrome' : 'text-white/85'}>{item.text}</span>
          <StarFourIcon className="marquee-star" />
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  return (
    <div
      className="marquee-shell"
      role="group"
      aria-label="MONACO Studio: ediciones limitadas, envíos nacionales y diseño urbano"
    >
      <p className="sr-only">
        MONACO Studio. Ediciones limitadas. Envíos nacionales. Diseño urbano.
      </p>

      <div className="marquee-track" data-paused={paused} aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>

      <div className="marquee-fade" aria-hidden="true" />
      <button
        type="button"
        className="marquee-toggle"
        onClick={() => setPaused((current) => !current)}
        aria-label={paused ? 'Reanudar cinta editorial' : 'Pausar cinta editorial'}
      >
        {paused ? <PlayIcon className="h-3.5 w-3.5" /> : <PauseIcon className="h-4 w-4" />}
      </button>
    </div>
  )
}
