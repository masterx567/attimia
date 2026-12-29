import { Link } from 'react-router'
import { useSession } from '../hooks/useSession.js'

// Consenso preventivo per i contenuti di terze parti: richiesto dalla normativa sulla privacy
export function VideoConsent() {
  const { technique, setHasVideoConsent, removeGuide } = useSession()

  return (
    <section className="consent" aria-labelledby="consent-title">
      <h2 id="consent-title">La guida è su YouTube</h2>
      <p>
        Se carichi il video di {technique.video.channel}, Google riceve il tuo indirizzo IP e può usare cookie, anche
        per la pubblicità.<br />
        Ricordiamo la scelta su questo dispositivo e puoi cambiarla nella pagina{' '}
        <Link to="/cookie">Cookie</Link>.
      </p>
      <div className="controls">
        <button type="button" className="button button-quiet" onClick={() => setHasVideoConsent(true)}>Accetta e carica</button>
        <button type="button" className="button button-quiet" onClick={removeGuide}>Continua senza video</button>
      </div>
    </section>
  )
}
