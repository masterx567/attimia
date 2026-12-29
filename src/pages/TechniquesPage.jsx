import { LoadStatus } from '../components/LoadStatus.jsx'
import { TechniqueCard } from '../components/TechniqueCard.jsx'
import { useTechniques } from '../hooks/useTechniques.js'
import { SITE_NAME } from '../utils/site.js'

export function TechniquesPage() {
  const { techniques, status } = useTechniques()

  return (
    <main className="page">
      <title>{`Tecniche · ${SITE_NAME}`}</title>
      <h1>Tecniche</h1>
      <p className="lead">Quattro modi di meditare.<br />
      Provane uno per qualche giorno prima di cambiare.</p>
      {status === 'ready' ? (
        <ul className="cards">
          {techniques.map((technique) => <TechniqueCard key={technique.id} technique={technique} />)}
        </ul>
      ) : (
        <LoadStatus status={status} />
      )}
      <p className="muted note">
        La meditazione non sostituisce le cure mediche.<br />
        Se provoca ansia o malessere, fermati e parlane con un
        professionista.<br />
        Per approfondire:{' '}
        <a href="https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety">
          efficacia e sicurezza secondo l’NCCIH (in inglese)
        </a>.
      </p>
    </main>
  )
}
