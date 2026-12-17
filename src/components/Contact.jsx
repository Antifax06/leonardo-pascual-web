import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { site } from '../data/siteData.js'

function QrCard() {
  return (
    <div className="qr">
      <img src={site.qr} alt="Código QR para conocer los proyectos" width="332" height="332" loading="lazy" />
      <p>Conoce nuestros proyectos</p>
    </div>
  )
}

export default function Contact() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`
  return (
    <section id="contacto" className="section contact">
      <div className="container contact__grid">
        <div>
          <h2>Hablemos de tu obra</h2>
          <p className="lead">Cuéntanos qué necesitas construir o remodelar y te respondemos.</p>
          <ul className="contact__list">
            <li><Phone size={22} aria-hidden="true" /><a href={`tel:${site.phoneHref}`}>{site.phone}</a></li>
            <li><Mail size={22} aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><MapPin size={22} aria-hidden="true" /><span>{site.location}</span></li>
          </ul>
          <div className="contact__cta">
            <a className="btn btn--primary" href={`tel:${site.phoneHref}`}><Phone size={18} aria-hidden="true" /> Llamar ahora</a>
            <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Contactar por WhatsApp</a>
            <a className="btn btn--ghost" href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" /> Enviar correo electrónico</a>
          </div>
        </div>
        <QrCard />
      </div>
    </section>
  )
}
