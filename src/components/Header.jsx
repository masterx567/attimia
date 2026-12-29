import { Link, NavLink } from 'react-router'
import { useSession } from '../hooks/useSession.js'
import { isActive } from '../store/timerReducer.js'
import { SITE_NAME } from '../utils/site.js'
import { formatTime } from '../utils/time.js'

export function Header() {
  const { timer } = useSession()

  return (
    <header className="header">
      <Link to="/" className="brand">{SITE_NAME}</Link>
      <nav aria-label="Principale">
        <NavLink to="/" end>
          Timer{isActive(timer) && <span className="nav-time"> {formatTime(timer.remainingMs)}</span>}
        </NavLink>
        <NavLink to="/tecniche">Tecniche</NavLink>
      </nav>
    </header>
  )
}
