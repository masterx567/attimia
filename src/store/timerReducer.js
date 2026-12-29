import { MINUTE_MS } from '../utils/time.js'

const MAX_VIDEO_DRIFT_MS = 1500
const DEFAULT_MS = 10 * MINUTE_MS

export const initialTimer = {
  status: 'idle', // idle | running | paused | finished
  durationMs: DEFAULT_MS,
  remainingMs: DEFAULT_MS,
  endsAt: null,
}

export function isActive(timer) {
  return timer.status === 'running' || timer.status === 'paused'
}

function isAligned(timer, action) {
  return action.remainingMs === undefined || Math.abs(timer.endsAt - action.now - action.remainingMs) < MAX_VIDEO_DRIFT_MS
}

// Tempo residuo calcolato dal timestamp di fine: gli intervalli sono rallentati nelle schede in background
function updateRemaining(timer, now) {
  const remainingMs = Math.max(0, timer.endsAt - now)
  return remainingMs === 0
    ? { ...timer, status: 'finished', remainingMs, endsAt: null }
    : { ...timer, remainingMs }
}

export function timerReducer(timer, action) {
  switch (action.type) {
    case 'setMinutes': {
      if (isActive(timer)) return timer
      const durationMs = Math.round(action.minutes * MINUTE_MS)
      return { status: 'idle', durationMs, remainingMs: durationMs, endsAt: null }
    }
    case 'start': {
      if (timer.status === 'running' && isAligned(timer, action)) return timer
      const remainingMs = action.remainingMs ?? (timer.status === 'paused' ? timer.remainingMs : timer.durationMs)
      return { ...timer, status: 'running', remainingMs, endsAt: action.now + remainingMs }
    }
    case 'tick':
      return timer.status === 'running' ? updateRemaining(timer, action.now) : timer
    case 'pause': {
      if (timer.status !== 'running') return timer
      const updated = updateRemaining(timer, action.now)
      return updated.status === 'finished' ? updated : { ...updated, status: 'paused', endsAt: null }
    }
    case 'reset':
      return { ...timer, status: 'idle', remainingMs: timer.durationMs, endsAt: null }
    default:
      throw new Error(`Unknown timer action: ${action.type}`)
  }
}
