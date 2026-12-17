# Mtro. Leonardo Pascual – Sitio web

Sitio corporativo estático hecho con React + Vite. Sin backend, sin APIs de pago.

## Ejecutar en Visual Studio Code
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera /dist
```

## Editar contenido
Todo está en `src/data/siteData.js`: contacto, servicios y proyectos. El QR está en `public/images/qr-original.webp` y las fotos en `public/images/projects/`.

**Agregar un proyecto:** copia la foto a `public/images/projects/` (idealmente WebP, 1200×900) y añade en `projects`:
```js
{ title: 'Nombre', image: 'foto.webp', alt: 'Descripción', text: '...', specs: [{ icon: 'bed', label: '3 habitaciones' }] }
```

## Publicar en GitHub Pages
1. Crea un repositorio y sube el proyecto a la rama `main`.
2. En GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` a `main` publica automáticamente (`.github/workflows/deploy.yml`).

`vite.config.js` usa `base: './'`, por lo que funciona con cualquier nombre de repositorio.
