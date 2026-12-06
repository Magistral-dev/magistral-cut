import { Link } from 'react-router-dom'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" to="/" aria-label="MAGISTRAL – Accueil">
      <svg className="brand-mark" viewBox="0 0 48 48" role="img" aria-label="Logo MAGISTRAL">
        <path d="M24 3 43 14v20L24 45 5 34V14Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
        <path d="m24 10 12 7v14l-12 7-12-7V17Z" fill="none" stroke="currentColor" strokeWidth="1"/>
        <path d="M24 10v28M12 17l24 14M36 17 12 31" stroke="currentColor" strokeWidth=".8"/>
        <circle cx="24" cy="24" r="3" fill="currentColor"/>
      </svg>
      {!compact && <span><strong>MAGISTRAL</strong><small>Technologies &amp; Smart Solutions</small></span>}
    </Link>
  )
}
