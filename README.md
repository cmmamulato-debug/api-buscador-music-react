# app-buscador-musica

Buscador de música con React + Vite usando la **iTunes Search API** de Apple
(https://itunes.apple.com), que **no requiere API key** y permite peticiones
directas desde el navegador (CORS abierto).

## Funcionalidades

- Canciones populares al cargar la home.
- Búsqueda de canciones o artistas mientras se escribe (debounce de 400 ms).
- Página de detalle con portada del álbum, artista, álbum, género, año y
  reproductor de adelanto de 30 segundos (`previewUrl`).
- Enlace a Apple Music.

## Estructura

- `src/api/itunes.js` → funciones `fetch` a iTunes (populares, búsqueda, detalle).
- `src/components/` → `Header`, `SearchBar`, `SongCard` (cada uno con su CSS).
- `src/pages/` → `Home`, `Detalle`.
- `src/hooks/useDebounce.js` → debounce para la búsqueda.
- `src/styles/` → `global.css` y `variables.css`.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abrir http://localhost:5173

## Desplegar en Vercel

No necesita variables de entorno: solo importa el repositorio en Vercel
(preset Vite, output `dist`) y despliega.
