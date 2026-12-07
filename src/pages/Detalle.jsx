import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import { getSongDetail, getArtworkUrl } from '../api/itunes.js'
import './Detalle.css'

function Detalle() {
  const { id } = useParams()
  const [song, setSong] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadSongDetail() {
      try {
        setLoading(true)
        setError(null)
        setSong(null)
        const data = await getSongDetail(id, controller.signal)
        if (!controller.signal.aborted) {
          setSong(data)
        }
      } catch (err) {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(err.message || 'Ocurrió un error al cargar la canción.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSongDetail()

    return () => {
      controller.abort()
    }
  }, [id])

  const year = song?.releaseDate ? song.releaseDate.slice(0, 4) : ''
  const artworkUrl = getArtworkUrl(song?.artworkUrl100)

  return (
    <div className="detalle">
      <Header />

      <main className="detalle__main">
        <div>
          <Link to="/" className="detalle__back">
            <svg
              className="detalle__back-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Volver
          </Link>
        </div>

        {loading && (
          <p className="detalle__status">Cargando canción...</p>
        )}

        {!loading && error && (
          <p className="detalle__status detalle__status--error">{error}</p>
        )}

        {!loading && !error && song && (
          <article className="detalle__card">
            <div className="detalle__artwork">
              {artworkUrl ? (
                <img
                  className="detalle__artwork-img"
                  src={artworkUrl}
                  alt={`Portada de ${song.trackName}`}
                />
              ) : (
                <svg
                  className="detalle__artwork-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label={`Sin portada disponible para ${song.trackName}`}
                >
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              )}
            </div>

            <div className="detalle__info">
              <div className="detalle__header">
                <h1 className="detalle__title">{song.trackName}</h1>
                {year && <span className="detalle__year">{year}</span>}
              </div>

              <p className="detalle__artist">{song.artistName}</p>

              <dl className="detalle__meta">
                <div className="detalle__meta-item">
                  <dt className="detalle__meta-label">Álbum</dt>
                  <dd className="detalle__meta-value">
                    {song.collectionName ?? '—'}
                  </dd>
                </div>
                <div className="detalle__meta-item">
                  <dt className="detalle__meta-label">Género</dt>
                  <dd className="detalle__meta-value">
                    {song.primaryGenreName ?? '—'}
                  </dd>
                </div>
              </dl>

              {song.previewUrl && (
                <div className="detalle__player">
                  <h2 className="detalle__subtitle">Escucha un adelanto</h2>
                  <audio
                    controls
                    src={song.previewUrl}
                    className="detalle__audio"
                  >
                    Tu navegador no soporta la reproducción de audio.
                  </audio>
                </div>
              )}

              {song.trackViewUrl && (
                <a
                  className="detalle__link"
                  href={song.trackViewUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver en Apple Music
                </a>
              )}
            </div>
          </article>
        )}
      </main>

      <footer className="detalle__footer">
        Datos proporcionados por iTunes Search API
      </footer>
    </div>
  )
}

export default Detalle
