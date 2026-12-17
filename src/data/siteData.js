// Todo el contenido editable del sitio vive aquí.
const base = import.meta.env.BASE_URL

export const site = {
  name: 'Mtro. Leonardo Pascual',
  role: 'Maestro constructor de obras',
  phone: '829 233 2470',
  phoneHref: '+18292332470',
  whatsapp: '18292332470',
  email: 'obraspascuallp@gmail.com',
  location: 'Brisas del Llano, Zona Este, República Dominicana',
  qr: `${base}images/qr-original.webp`,
  whatsappMessage: 'Hola Mtro. Leonardo, me gustaría solicitar información sobre un proyecto.',
}

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

// icon: nombre de un icono de lucide-react registrado en Services.jsx
export const services = [
  { icon: 'HardHat', title: 'Construcción de obras', text: 'Ejecución de obras con control de materiales, medidas y tiempos.' },
  { icon: 'Hammer', title: 'Remodelaciones', text: 'Renovación de espacios existentes con orden y atención al detalle.' },
  { icon: 'ClipboardCheck', title: 'Supervisión de obras', text: 'Seguimiento en sitio para que la obra avance según lo acordado.' },
  { icon: 'Ruler', title: 'Planificación de proyectos', text: 'Organización de etapas, recursos y alcance antes de empezar.' },
  { icon: 'MessagesSquare', title: 'Asesoría en construcción', text: 'Orientación clara para decidir materiales, procesos y prioridades.' },
  { icon: 'PaintRoller', title: 'Acabados y terminaciones', text: 'Cierre de obra con terminaciones limpias y bien ejecutadas.' },
]

// Para agregar un proyecto: copia la foto a public/images/projects/ y añade un objeto aquí.
// Íconos disponibles en specs: bed, bath, area, floors, extra
export const projects = [
  {
    title: 'Residencia de 1 nivel con marquesina',
    image: 'residencia-marquesina.webp', width: 1200, height: 675,
    alt: 'Residencia con marquesina, verja de alta seguridad y portón corredizo',
    text: 'Construcción completa con proyección para segundo piso. Fachada moderna con revestimiento en piedra decorativa, fascia perimetral, pañete fino y verja de alta seguridad con portón corredizo.',
    specs: [
      { icon: 'bed', label: '3 habitaciones' },
      { icon: 'bath', label: '2 baños' },
      { icon: 'area', label: '150 m²' },
      { icon: 'floors', label: 'Proyección a 2.º piso' },
      { icon: 'extra', label: 'Pileta' },
    ],
  },
  {
    title: 'Residencia contemporánea de 2 niveles + área social',
    image: 'residencia-contemporanea.webp', width: 1200, height: 675,
    alt: 'Residencia de dos niveles con fachada geométrica y área social techada',
    text: 'Construcción moderna con fachada geométrica en tres tonos y balcón con baranda de vidrio templado. Incluye área social techada a cuatro aguas y verja frontal combinada en muro calado, piedra natural y herrería.',
    specs: [
      { icon: 'bed', label: '5 habitaciones' },
      { icon: 'bath', label: '3 baños' },
      { icon: 'area', label: '200 m²' },
      { icon: 'floors', label: '2 pisos' },
      { icon: 'extra', label: 'Privada' },
    ],
  },
  {
    title: 'Residencia minimalista de 1 nivel',
    image: 'residencia-minimalista.webp', width: 936, height: 628,
    alt: 'Residencia minimalista con marquesina volada y portón metálico',
    text: 'Construcción de líneas rectas con pañete fino de alta precisión, marquesina volada con luces LED empotradas, detalles en madera y portón metálico moderno.',
    specs: [
      { icon: 'bed', label: '2 habitaciones' },
      { icon: 'bath', label: 'Baño en suite' },
      { icon: 'area', label: '90 m²' },
      { icon: 'floors', label: '1 piso' },
      { icon: 'extra', label: 'Lavadero' },
    ],
  },
]
