import { Link, useNavigate, useParams } from 'react-router'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { useSession } from '../hooks/useSession.js'
import { useTechniques } from '../hooks/useTechniques.js'
import { isActive } from '../store/timerReducer.js'
import { SITE_NAME } from '../utils/site.js'
import { NotFoundPage } from './NotFoundPage.jsx'

export function TechniquePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { techniques, status } = useTechniques()
  const { timer, setMinutes, setTechnique } = useSession()

  if (status !== 'ready') return <main className="page"><LoadStatus status={status} /></main>

  const technique = techniques.find((item) => item.id === id)
  if (!technique) return <NotFoundPage />

  function handlePrepare() {
    setTechnique(technique)
    setMinutes(technique.video.seconds / 60)
    navigate('/')
  }

  return (
    <main className="page technique">
      <title>{`${technique.title} · ${SITE_NAME}`}</title>
      <img src={import.meta.env.BASE_URL + technique.image} alt={technique.alt} width="640" height="400" />
      <div>
        <Link to="/tecniche">Tutte le tecniche</Link>
        <h1>{technique.title}</h1>
        <p className="lead">{technique.summary}</p>
        <ol>
          {technique.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <p className="muted">
          La guida è un video di {technique.video.channel} su YouTube, che può mostrare pubblicità.
        </p>
        {isActive(timer) ? (
          <Link to="/" className="button">Torna alla sessione</Link>
        ) : (
          <button type="button" className="button" onClick={handlePrepare}>
            Medita con questa guida
          </button>
        )}
      </div>
    </main>
  )
}
