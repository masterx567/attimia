import { Link } from 'react-router'
import { useSession } from '../hooks/useSession.js'
import { POLICY_DATE, SITE_NAME } from '../utils/site.js'

export function CookiePage() {
  const { hasVideoConsent, setHasVideoConsent } = useSession()

  return (
    <main className="page legal">
      <title>{`Cookie · ${SITE_NAME}`}</title>
      <h1>Cookie</h1>
      <p className="lead">{SITE_NAME} non usa cookie propri.<br />
      Quelli di YouTube arrivano solo se accetti i video.</p>

      <h2>La tua scelta</h2>
      <p role="status">{hasVideoConsent ? 'Hai accettato i video di YouTube.' : 'I video di YouTube sono bloccati.'}</p>
      <button type="button" className="button button-quiet" onClick={() => setHasVideoConsent(!hasVideoConsent)}>
        {hasVideoConsent ? 'Revoca il consenso' : 'Accetta i video'}
      </button>

      <h2>Cosa viene salvato</h2>
      <h3>consenso-youtube</h3>
      <p>
        Di questo sito, nella memoria locale del browser.<br />
        Ricorda che hai accettato i video.<br />
        È tecnico, quindi non richiede
        consenso, e resta finché lo revochi o cancelli i dati del browser.
      </p>
      <h3>Cookie e memoria locale di YouTube</h3>
      <p>
        Di Google, solo dopo il tuo consenso.<br />
        Servono a riprodurre il video, misurarne l’uso e mostrare pubblicità.<br />
        Usiamo
        l’indirizzo youtube-nocookie.com, che riduce il tracciamento ma non lo elimina.<br />
        Durata e dettagli sono
        nell’<a href="https://policies.google.com/technologies/cookies?hl=it">informativa di Google sui cookie</a>.
      </p>

      <h2>Dopo la revoca</h2>
      <p>
        I video non si caricano più.<br />
        Non possiamo cancellare ciò che YouTube ha già salvato: puoi farlo dalle impostazioni
        del browser, alla voce cookie e dati dei siti.
      </p>

      <p>Per tutto il resto leggi la pagina <Link to="/privacy">Privacy</Link>.</p>
      <p className="muted">Ultimo aggiornamento: {POLICY_DATE}</p>
    </main>
  )
}
