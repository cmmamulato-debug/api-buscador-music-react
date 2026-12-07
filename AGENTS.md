# app-buscador-movies

Buscador de películas con la API de TMDB.

## Reglas del agente
- Haz solo lo que se pide. Nada extra.
- No toques archivos que no tengan relación con la tarea.
- No instales dependencias sin permiso explícito.
- No leas archivos innecesarios; lee solo lo que la tarea requiere.
- Respuestas cortas, sin explicaciones largas. Al terminar: 1-2 líneas con lo hecho.
- Si falta información, pregunta en una línea en vez de suponer.

## Stack y restricciones
- React + Vite + **JavaScript** (NO TypeScript). Archivos `.jsx` / `.js`.
- CSS normal con variables. NO Tailwind, NO librerías de UI.
- Componentes funcionales y hooks. Sin librerías extra salvo permiso.
- `react-router-dom` solo cuando se pida la página de detalle.
- UI y textos en español.

## Estructura
- `src/api/` → funciones `fetch` a TMDB (populares, búsqueda, detalle). Sin JSX.
- `src/components/` → componentes reutilizables (MovieCard, SearchBar...). Cada uno con su CSS.
- `src/pages/` → vistas completas (Home, Detalle).
- `src/hooks/` → hooks propios (ej. `useDebounce`, `useMovies`).
- `src/styles/` → estilos globales y `variables.css`.
- `references/` → capturas del diseño. Fuera de `src`, no es código.

## API de TMDB
- Variables en `.env` (nunca escribas ni muestres sus valores):
  - `import.meta.env.VITE_API_KEY_API` → API key
  - `import.meta.env.VITE_URL_BASE_API` → URL base, **ya termina en "/"** (no agregues otra)
- Todas las peticiones llevan `api_key` y `language=es-MX`.
- Endpoints (relativos a la URL base, sin "/" inicial):
  - Populares: `movie/popular`
  - Búsqueda: `search/movie?query=...`
  - Detalle: `movie/{id}`
- Búsqueda mientras se escribe: usar debounce (~400 ms) y no buscar si el texto está vacío (mostrar populares).
- Imágenes: `https://image.tmdb.org/t/p/w500` + `poster_path`. Si `poster_path` es `null`, mostrar un placeholder.
- Año: tomarlo de `release_date.slice(0, 4)`.
- Manejar estados de carga y error.

## Diseño (references/)
- Solo mira la imagen relevante (`home.png`, `detalle.png`) cuando la tarea sea de estilos/UI. En otras tareas, no la abras.
- Colores y fuentes se definen UNA sola vez en `src/styles/variables.css`.
- Los componentes usan esas variables (`var(--...)`). Nunca valores hardcodeados de color o fuente.
