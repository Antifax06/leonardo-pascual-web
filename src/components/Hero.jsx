import Logo from './Logo.jsx'
import { site } from '../data/siteData.js'

// Dibujo arquitectónico original (no es una fotografía): elevación de una edificación con cotas.
function Blueprint() {
  return (
    <svg className="hero__art" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
      <g className="bp-grid" stroke="#fff" strokeOpacity=".07">
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <line x1={i * 40} y1="0" x2={i * 40} y2="520" />
            <line x1="0" y1={i * 40} x2="520" y2={i * 40} />
          </g>
        ))}
      </g>
      <g fill="none" stroke="#FFC400" strokeWidth="3" strokeLinejoin="miter">
        <path className="bp-draw" d="M60 450V210L200 130V450" />
        <path className="bp-draw" d="M200 450V90h120v360" />
        <path className="bp-draw" d="M320 450V250h140v200" />
        <path className="bp-draw" d="M30 450h470" />
      </g>
      <g fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5">
        <path d="M230 130h60M230 180h60M230 230h60M230 280h60M230 330h60M230 380h60" />
        <path d="M350 290h80M350 340h80M350 390h80" />
        <path d="M90 250h80M90 300h80M90 350h80M90 400h80" />
      </g>
      <g stroke="#FFC400" strokeWidth="1.5" fill="none">
        <path d="M485 90v360M478 90h14M478 450h14" />
        <path d="M200 60h120M200 53v14M320 53v14" />
      </g>
      <rect x="440" y="40" width="40" height="40" fill="#FFC400" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__stripe" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="hero__logo"><Logo height={72} /></div>
          <h1>Construimos tus ideas, edificamos tu futuro</h1>
          <p className="hero__sub">
            {site.name}, {site.role.toLowerCase()} en la Zona Este. Obra nueva, remodelaciones y supervisión con responsabilidad en cada etapa.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#proyectos">Conoce nuestros proyectos</a>
            <a className="btn btn--ghost" href="#contacto">Solicitar información</a>
          </div>
        </div>
        <Blueprint />
      </div>
    </section>
  )
}
