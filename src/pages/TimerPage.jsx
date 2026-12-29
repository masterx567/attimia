import { Link } from 'react-router'
import { DurationPicker } from '../components/DurationPicker.jsx'
import { GuideVideo } from '../components/GuideVideo.jsx'
import { SoundPicker } from '../components/SoundPicker.jsx'
import { Sunset } from '../components/Sunset.jsx'
import { TimerControls } from '../components/TimerControls.jsx'
import { VideoConsent } from '../components/VideoConsent.jsx'
import { useSession } from '../hooks/useSession.js'
import { isActive } from '../store/timerReducer.js'
import { SITE_NAME } from '../utils/site.js'
import { formatTime } from '../utils/time.js'

const MESSAGES = {
  idle: 'Scegli quanto restare.\nIl sole farà il resto.',
  running: 'Respira.\nNon c’è altro da fare.',
  paused: 'In pausa.\nRiprendi quando vuoi.',
  finished: 'Sessione conclusa.\nApri gli occhi con calma.',
}

export function TimerPage() {
  const { timer, technique, video, hasVideoConsent } = useSession()
  const needsConsent = technique && !hasVideoConsent
  const time = formatTime(timer.remainingMs)

  return (
    <main>
      <title>{isActive(timer) ? `${time} · ${SITE_NAME}` : `${SITE_NAME}, timer per meditare`}</title>
      <h1 className="visually-hidden">Timer per la meditazione</h1>
      <Sunset />
      <section className="timer">
        <p className="time" role="timer">{time}</p>
        <p className="message" role="status">
          {timer.status === 'idle' && video.status === 'ready' ? 'Premi Avvia o tocca il video.' : MESSAGES[timer.status]}
        </p>
        {needsConsent && <VideoConsent />}
        {technique && hasVideoConsent && <GuideVideo />}
        {!technique && !isActive(timer) && (
          <>
            <Link to="/tecniche">Scegli una meditazione guidata</Link>
            <DurationPicker />
          </>
        )}
        {!needsConsent && <TimerControls />}
        <SoundPicker />
      </section>
      <section className="intro">
        <h2>Prima volta?</h2>
        <p>
          Meditare è allenare l’attenzione: scegli una cosa da osservare, come il respiro, e tornaci ogni volta
          che la mente si allontana.<br />
          Bastano cinque minuti per iniziare.
        </p>
        <Link to="/tecniche">Scegli una tecnica</Link>
      </section>
    </main>
  )
}
