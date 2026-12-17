import Logo from './Logo.jsx'
import { site, navLinks } from '../data/siteData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo height={56} />
          <p className="footer__name">{site.name}</p>
          <p className="footer__role">{site.role}</p>
        </div>
        <nav aria-label="Navegación rápida">
          <h2 className="footer__title">Navegación</h2>
          <ul>{navLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="footer__title">Contacto</h2>
          <ul>
            <li><a href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="container footer__copy">© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</div>
    </footer>
  )
}
