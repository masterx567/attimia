import { useSession } from '../hooks/useSession.js'

const START_LABELS = { idle: 'Avvia', paused: 'Riprendi', finished: 'Medita ancora' }

export function TimerControls() {
  const { timer, video, start, pause, reset } = useSession()
  const isRunning = timer.status === 'running'

  return (
    <div className="controls">
      <button type="button" className="button" disabled={video.status === 'loading'} onClick={isRunning ? pause : start}>
        {isRunning ? 'Pausa' : START_LABELS[timer.status]}
      </button>
      {timer.status !== 'idle' && (
        <button type="button" className="button button-quiet" onClick={reset}>Ricomincia</button>
      )}
    </div>
  )
}
