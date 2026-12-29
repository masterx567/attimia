import { Link } from 'react-router'
import { SITE_NAME } from '../utils/site.js'

export function NotFoundPage() {
  return (
    <main className="page">
      <title>{`Pagina non trovata · ${SITE_NAME}`}</title>
      <h1>Pagina non trovata</h1>
      <p className="lead">Questo sentiero non porta da nessuna parte.</p>
      <Link to="/" className="button">Torna al timer</Link>
    </main>
  )
}
