# JuliShop — Tienda online de Juliana Aldana

Tienda de belleza y cuidado personal para creadoras de contenido. App web moderna,
responsive (desktop 1440px / mobile 393px), sin backend (datos mock + estado local).

## Stack
- React 18 + Vite + TypeScript
- React Router 6
- Tailwind CSS
- Estado del carrito con Context (`src/store/cart.tsx`)

## Scripts
```bash
npm install
npm run dev      # desarrollo
npm run build    # build de producción -> dist/
npm run preview  # sirve el build
```

## Rutas
- `/` Inicio (hero, carrusel de videos, recomendados, modal de apertura UGC)
- `/catalogo` Catálogo con filtros funcionales, orden y paginación
- `/producto/:id` Detalle de producto (galería sticky, tabs, relacionados)
- `/videos` Vídeos — desktop: player + quick view lateral; mobile: feed scroll tipo Reels con mini-detalle en bottom sheet
- `/sobre-mi` Perfil, redes y sellos de confianza

## Deploy
Listo para Vercel (`vercel.json`) o Netlify (`public/_redirects`). Build command `npm run build`, output `dist`.

## Notas
- Datos mock en `src/data/products.ts` y `src/data/videos.ts` (precios en COP).
- Las imágenes reales provienen del prototipo original; algunas fotos de producto se
  reutilizan por categoría porque el prototipo descargado solo incluía 6 fotos originales.
