export const MIN_MINUTES = 1
export const MAX_MINUTES = 180
export const MINUTE_MS = 60_000

export function isValidMinutes(value) {
  return Number.isInteger(value) && value >= MIN_MINUTES && value <= MAX_MINUTES
}

export function clampMinutes(value) {
  return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, Math.round(value)))
}

export function formatTime(ms) {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
