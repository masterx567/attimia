import { useSession } from '../hooks/useSession.js'

const STARS = [[6, 14], [15, 30], [23, 10], [33, 24], [42, 9], [58, 28], [68, 13], [76, 26], [84, 10], [93, 22]]

// Coordinate del sole in base all'avanzamento (0-1): seno e coseno producono una traiettoria ad arco
function getSunPosition(progress) {
  const angle = Math.PI * progress
  return {
    '--sun-x': `${-36 * Math.cos(angle)}%`,
    '--sun-y': `${235 + 138 * progress - 175 * Math.sin(angle)}px`,
  }
}

// Indicatore di avanzamento grafico: rende il tempo leggibile senza testo
export function Sunset() {
  const { progress } = useSession()

  return (
    <svg className="sunset" aria-hidden="true" style={{ '--progress': progress, ...getSunPosition(progress) }}>
      <rect className="sky-day" width="100%" height="95%" />
      <rect className="sky-night" width="100%" height="95%" />
      <g className="stars">
        {STARS.map(([x, y]) => <circle key={x} cx={`${x}%`} cy={`${y}%`} r="1.5" />)}
      </g>
      {/* Livelli SVG separati: evitano la deformazione del sole al variare della larghezza */}
      <g className="sun-across">
        <svg viewBox="0 0 300 420" overflow="visible">
          <g className="sun">
            <circle cx="150" r="105" opacity="0.2" />
            <circle cx="150" r="68" />
          </g>
        </svg>
      </g>
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none">
        <path className="hill-far" d="M0 290Q240 190 520 270T1000 290T1440 290V400H0Z" />
        <path className="hill-mid" d="M0 330Q320 260 640 325T1160 340T1440 325V410H0Z" />
        <path className="hill-near" d="M0 390Q360 330 760 375T1440 365V420H0Z" />
      </svg>
    </svg>
  )
}
