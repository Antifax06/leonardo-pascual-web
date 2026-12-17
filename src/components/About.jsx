import { MapPin, ShieldCheck, Eye } from 'lucide-react'
import { site, projects } from '../data/siteData.js'

const base = import.meta.env.BASE_URL
const photo = projects[1]

const values = [
  { icon: ShieldCheck, title: 'Compromiso', text: 'Cada proyecto se atiende con responsabilidad y dedicación.' },
  { icon: Eye, title: 'Atención al detalle', text: 'Calidad en la ejecución, desde la base hasta la terminación.' },
]

export default function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="container about__grid">
        <div className="about__visual">
          <img className="about__frame" src={`${base}images/projects/${photo.image}`} alt={photo.alt} loading="lazy" width="1200" height="675" />
          <div className="about__tag"><MapPin size={18} /> Zona Este, R.D.</div>
        </div>
        <div>
          <h2>Experiencia, compromiso y construcción</h2>
          <p className="lead">
            En {site.name} trabajamos con compromiso, responsabilidad y dedicación en el desarrollo de proyectos de construcción. Nuestro enfoque es ofrecer soluciones constructivas con atención a los detalles, calidad en la ejecución y compromiso con cada cliente.
          </p>
          <ul className="about__values">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={26} aria-hidden="true" />
                <div><strong>{title}</strong><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
