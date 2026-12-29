import { Link } from 'react-router'

export function Footer() {
  return (
    <footer className="footer">
      <nav aria-label="Informazioni legali">
        <Link to="/privacy">Privacy</Link>
        <Link to="/cookie">Cookie</Link>
      </nav>
    </footer>
  )
}
