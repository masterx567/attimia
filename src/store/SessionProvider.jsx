import { useEffect, useReducer, useState } from 'react'
import { useAmbientSound } from '../hooks/useAmbientSound.js'
import { useVideoConsent } from '../hooks/useVideoConsent.js'
import { useWakeLock } from '../hooks/useWakeLock.js'
import { scheduleBell, unlockAudio } from '../utils/audio.js'
import { MINUTE_MS } from '../utils/time.js'
import { SessionContext } from './SessionContext.js'
import { initialTimer, isActive, timerReducer } from './timerReducer.js'

// Costanti di stato del player: evitano valori numerici non documentati nel codice
const ENDED = 0
const PLAYING = 1

// Provider dello stato globale: posto sopra le route per mantenere la sessione al cambio pagina
export function SessionProvider({ children }) {
  const [timer, dispatch] = useReducer(timerReducer, initialTimer)
  const [sound, setSound] = useState('silenzio')
  const [volume, setVolume] = useState(0.5)
  const [technique, setTechnique] = useState(null)
  const [video, setVideo] = useState({ status: 'none' }) // none | loading | ready | error
  const { hasVideoConsent, setHasVideoConsent } = useVideoConsent()
  const progress = 1 - timer.remainingMs / timer.durationMs
  const isRunning = timer.status === 'running'
  const { endsAt } = timer

  useEffect(() => {
    if (!isRunning) return
    const bell = scheduleBell(endsAt - Date.now())
    const interval = setInterval(() => dispatch({ type: 'tick', now: Date.now() }), 250)
    return () => {
      clearInterval(interval)
      if (Date.now() < endsAt) bell.cancel()
      else bell.finish()
    }
  }, [isRunning, endsAt])

  useAmbientSound(sound, volume, isRunning)
  useWakeLock(isRunning)

  function pauseTimer() {
    dispatch({ type: 'pause', now: Date.now() })
  }

  function start() {
    unlockAudio()
    if (video.status !== 'ready') {
      dispatch({ type: 'start', now: Date.now() })
      return
    }
    // Avvio del timer delegato a syncWithVideo: la riproduzione può iniziare in ritardo
    if (timer.status !== 'paused') video.player.seekTo(0)
    video.player.playVideo()
  }

  function pause() {
    pauseTimer()
    if (video.status === 'ready') video.player.pauseVideo()
  }

  function reset() {
    dispatch({ type: 'reset' })
    if (video.status === 'ready') video.player.pauseVideo()
  }

  function setMinutes(minutes) {
    dispatch({ type: 'setMinutes', minutes })
  }

  function removeGuide() {
    setTechnique(null)
    setMinutes(Math.round(timer.durationMs / MINUTE_MS))
  }

  // Il player è la fonte di verità: evita disallineamenti dovuti a buffering, seek o pubblicità
  function syncWithVideo(state, seconds) {
    if (state === PLAYING || (state === ENDED && isActive(timer))) {
      unlockAudio()
      const remainingMs = Math.max(0, timer.durationMs - seconds * 1000)
      dispatch({ type: 'start', now: Date.now(), remainingMs })
    } else if (state !== ENDED) {
      pauseTimer()
    }
  }

  const session = {
    timer,
    progress,
    technique,
    video,
    hasVideoConsent,
    setHasVideoConsent,
    removeGuide,
    sound,
    volume,
    setTechnique,
    setVideo,
    setSound,
    setVolume,
    setMinutes,
    start,
    pause,
    pauseTimer,
    reset,
    syncWithVideo,
  }

  return <SessionContext value={session}>{children}</SessionContext>
}
