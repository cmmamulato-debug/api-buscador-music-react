// API de música: iTunes Search API (Apple) — no requiere API key y permite CORS.
// Docs: https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTunesSearchAPI/

const BASE_URL = 'https://itunes.apple.com'

/**
 * Devuelve la portada del álbum en alta resolución.
 * @param {string} artworkUrl100 - URL de portada 100x100 que devuelve la API
 * @returns {string|null}
 */
export function getArtworkUrl(artworkUrl100) {
  return artworkUrl100
    ? artworkUrl100.replace('100x100bb.jpg', '600x600bb.jpg')
    : null
}

async function fetchItunes(path, params, signal) {
  const query = new URLSearchParams(params).toString()
  const response = await fetch(`${BASE_URL}${path}?${query}`, { signal })

  if (!response.ok) {
    throw new Error(`Error en la petición a iTunes: ${response.status}`)
  }

  return response.json()
}

/**
 * Canciones populares (búsqueda por defecto con un término genérico).
 * @returns {Promise<Array>} Lista de canciones
 */
export async function getPopularSongs(signal) {
  const data = await fetchItunes(
    '/search',
    { term: 'top hits', entity: 'song', limit: 24 },
    signal
  )
  return data.results ?? []
}

/**
 * Busca canciones por texto (título o artista).
 * @param {string} query - Texto de búsqueda
 * @returns {Promise<Array>} Lista de resultados
 */
export async function searchSongs(query, signal) {
  const trimmedQuery = query?.trim()
  if (!trimmedQuery) {
    return []
  }

  const data = await fetchItunes(
    '/search',
    { term: trimmedQuery, entity: 'song', limit: 24 },
    signal
  )
  return data.results ?? []
}

/**
 * Obtiene el detalle de una canción por su ID (trackId de iTunes).
 * @param {string|number} id - trackId de la canción
 * @returns {Promise<Object>} Detalle de la canción
 */
export async function getSongDetail(id, signal) {
  if (!id) {
    return Promise.reject(new Error('ID de canción inválido'))
  }

  const data = await fetchItunes('/lookup', { id }, signal)
  const track = data.results?.[0]

  if (!track) {
    throw new Error('No se encontró la canción solicitada')
  }

  return track
}
