# Archipiélago Intención · Portafolio de Alana María Huerta

Portafolio web explorable: un universo de islas flotantes (React + Three.js / React Three Fiber).

## Usar
```
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # versión final en dist/ (súbela a Netlify, Vercel o GitHub Pages)
```

## Añadir o editar contenido
- Textos, contacto, redes, herramientas: `src/data/site.ts`
- Proyectos (cada uno crea su isla automáticamente): `src/data/projects.ts`
- Imágenes: colócalas en `content/<proyecto>/` y ejecuta `python3 scripts/images.py`
  (genera WebP optimizados en 640/1200/2000 px).
- Posición de cada isla: `island.pos` en el proyecto; decoración: `island.kind`
  (`neon`, `tea`, `honey`, `desert`, `city`, ver `src/world/islands.tsx`).

## Estructura
- `src/world/` escena 3D (islas procedurales, puentes, nubes, cámara)
- `src/pages/MobileWorld.tsx` recorrido vertical para móvil (y si no hay WebGL)
- `src/pages/` About, páginas de proyecto y pantalla del mundo
- `src/components/` navegación, bloques editoriales, islas ilustradas (SVG), visor de imágenes

Navegación por hash: `#inicio`, `#about`, `#proyectos`, `#<slug-del-proyecto>`.
Respeta `prefers-reduced-motion`.
