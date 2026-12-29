import { Link } from 'react-router'
import { GITHUB_URL, HOSTING, OWNER, POLICY_DATE, SITE_NAME } from '../utils/site.js'

export function PrivacyPage() {
  return (
    <main className="page legal">
      <title>{`Privacy · ${SITE_NAME}`}</title>
      <h1>Privacy</h1>
      <p className="lead">{SITE_NAME} non chiede registrazione, non usa statistiche e non vende dati.</p>

      <h2>Titolare del trattamento</h2>
      <p>{OWNER}, contattabile su <a href={GITHUB_URL}>GitHub</a>.</p>

      <h2>Dati trattati</h2>
      <ul>
        <li>
          <strong>Uso del timer:</strong> durata, suoni e tecnica scelta restano nella memoria del tuo browser e spariscono
          quando chiudi la pagina.<br />
          Non ci arrivano.
        </li>
        <li>
          <strong>Dati tecnici:</strong> {HOSTING}, che ospita il sito, può registrare indirizzo IP, data e pagina richiesta
          per far funzionare e proteggere il servizio.<br />
          La base giuridica è il legittimo interesse.<br />
          I tempi di conservazione
          sono quelli indicati dal fornitore.
        </li>
        <li>
          <strong>Video guida:</strong> solo se accetti, il tuo browser si collega a YouTube.<br />
          Google riceve indirizzo IP e dati
          di utilizzo e li tratta come titolare autonomo, anche fuori dall’Unione europea.<br />
          La base giuridica è il tuo
          consenso.<br />
          Leggi l’<a href="https://policies.google.com/privacy?hl=it">informativa di Google</a>.
        </li>
      </ul>

      <h2>Consenso</h2>
      <p>
        Puoi usare il timer anche senza accettare i video.<br />
        Puoi revocare il consenso in ogni momento dalla
        pagina <Link to="/cookie">Cookie</Link>.
      </p>

      <h2>I tuoi diritti</h2>
      <p>
        Puoi chiedere accesso, rettifica, cancellazione, limitazione e portabilità dei tuoi dati, e opporti al loro
        trattamento, scrivendo su <a href={GITHUB_URL}>GitHub</a>.<br />
        Puoi anche presentare reclamo
        al <a href="https://www.garanteprivacy.it">Garante per la protezione dei dati personali</a>.
      </p>

      <p className="muted">Ultimo aggiornamento: {POLICY_DATE}</p>
    </main>
  )
}
