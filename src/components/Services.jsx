import { HardHat, Hammer, ClipboardCheck, Ruler, MessagesSquare, PaintRoller } from 'lucide-react'
import { services } from '../data/siteData.js'

const icons = { HardHat, Hammer, ClipboardCheck, Ruler, MessagesSquare, PaintRoller }

export default function Services() {
  return (
    <section id="servicios" className="section services">
      <div className="container">
        <div className="section__head">
          <h2>Servicios</h2>
          <p>Acompañamos la obra desde la planificación hasta la terminación.</p>
        </div>
        <ul className="services__list">
          {services.map((s) => {
            const Icon = icons[s.icon] || HardHat
            return (
              <li key={s.title} className="service">
                <Icon size={34} aria-hidden="true" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
