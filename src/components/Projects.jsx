import { BedDouble, Bath, Ruler, Layers, BadgeCheck } from 'lucide-react'
import { projects } from '../data/siteData.js'

const base = import.meta.env.BASE_URL
const icons = { bed: BedDouble, bath: Bath, area: Ruler, floors: Layers, extra: BadgeCheck }

export default function Projects() {
  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <div className="section__head">
          <h2>Proyectos</h2>
          <p>Obras terminadas de construcción residencial.</p>
        </div>
        <ul className="gallery">
          {projects.map((p) => (
            <li key={p.title} className="shot">
              <img src={`${base}images/projects/${p.image}`} alt={p.alt} loading="lazy" width={p.width} height={p.height} />
              <div className="shot__body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="specs">
                  {p.specs.map((s) => {
                    const Icon = icons[s.icon] || BadgeCheck
                    return <li key={s.label}><Icon size={16} aria-hidden="true" />{s.label}</li>
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
