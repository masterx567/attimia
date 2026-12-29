import { useEffect, useEffectEvent, useRef } from 'react'
import { Link } from 'react-router'
import { useSession } from '../hooks/useSession.js'
import { isActive } from '../store/timerReducer.js'
import { createPlayer, getContentState } from '../utils/youtube.js'

export function GuideVideo() {
  const { timer, technique, video, setVideo, removeGuide, pauseTimer, syncWithVideo } = useSession()
  const container = useRef(null)
  const videoId = technique.video.id

  const handleStateChange = useEffectEvent(syncWithVideo)
  const handleLeave = useEffectEvent(pauseTimer)
  const getStartSeconds = useEffectEvent(() => Math.floor((timer.durationMs - timer.remainingMs) / 1000))

  useEffect(() => {
    setVideo({ status: 'loading' })
    const destroy = createPlayer(container.current, {
      videoId,
      startSeconds: getStartSeconds(),
      onReady: (player) => setVideo({ status: 'ready', player }),
      onStateChange: (state, seconds) => handleStateChange(state, seconds),
      onError: () => setVideo({ status: 'error' }),
    })
    return () => {
      destroy()
      handleLeave()
      setVideo({ status: 'none' })
    }
  }, [videoId, setVideo])

  // Sincronizzazione periodica con il player: seek e annunci non sempre generano un evento affidabile
  const isSessionActive = isActive(timer)
  useEffect(() => {
    if (!isSessionActive || video.status !== 'ready') return
    const { player } = video
    const interval = setInterval(() => handleStateChange(getContentState(player), player.getCurrentTime()), 1000)
    return () => clearInterval(interval)
  }, [isSessionActive, video])

  return (
    <div className="guide">
      <div className="guide-video" ref={container} hidden={video.status === 'error'} />
      {video.status === 'error' && (
        <p role="alert">
          Il video non si carica.<br />
          Puoi usare il timer da solo o{' '}
          <a href={`https://www.youtube.com/watch?v=${videoId}`}>aprirlo su YouTube</a>.
        </p>
      )}
      <p className="muted">
        <Link to={`/tecniche/${technique.id}`}>{technique.title}</Link>, guida di {technique.video.channel}
      </p>
      {!isSessionActive && (
        <button type="button" className="chip" onClick={removeGuide}>Togli guida</button>
      )}
    </div>
  )
}
