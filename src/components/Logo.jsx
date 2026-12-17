import { site } from '../data/siteData.js'

// Logotipo del sitio: monograma geométrico amarillo y negro.
export default function Logo({ height = 44 }) {
  return (
    <svg className="logo" height={height} viewBox="0 0 48 48" role="img" aria-label={site.name}>
      <rect width="48" height="48" fill="#FFC400" />
      <path d="M12 8h9v24h15v8H12z" fill="#000" />
    </svg>
  )
}
