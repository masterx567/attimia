import { Link } from 'react-router'

export function TechniqueCard({ technique }) {
  return (
    <li className="card">
      <img src={import.meta.env.BASE_URL + technique.image} alt="" width="640" height="400" />
      <h2><Link to={`/tecniche/${technique.id}`}>{technique.title}</Link></h2>
      <p>{technique.summary}</p>
      <p className="muted">{Math.round(technique.video.seconds / 60)} minuti, guida di {technique.video.channel}</p>
    </li>
  )
}
