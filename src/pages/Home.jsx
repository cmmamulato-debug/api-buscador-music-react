import { useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SongCard from '../components/SongCard.jsx'
import { getPopularSongs, searchSongs } from '../api/itunes.js'
import { useDebounce } from '../hooks/useDebounce.js'
import './Home.css'

function Home() {
  const [query, setQuery] = useState('')
  const [instantQuery, setInstantQuery] = useState(null)
  const debouncedQuery = useDebounce(query, 400)
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const activeQuery = (instantQuery !== null ? instantQuery : debouncedQuery).trim()

  useEffect(() => {
    const controller = new AbortController()

    async function loadSongs() {
      try {
        setLoading(true)
        setError(null)
        setSongs([])
        const results = activeQuery
          ? await searchSongs(activeQuery, controller.signal)
          : await getPopularSongs(controller.signal)
        if (!controller.signal.aborted) {
          setSongs(results)
        }
      } catch (err) {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(err.message || 'Ocurrió un error al cargar las canciones.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSongs()

    return () => {
      controller.abort()
    }
  }, [activeQuery])

  function handleQueryChange(value) {
    setQuery(value)
    setInstantQuery(null)
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    setInstantQuery(query.trim())
  }

  function handleShowPopular() {
    setQuery('')
    setInstantQuery('')
  }

  return (
    <div className="home">
      <Header />

      <main className="home__main">
        <section className="home__hero">
          <h1 className="home__hero-title">Encuentra tu próxima canción</h1>
          <p className="home__hero-subtitle">
            Explora las canciones más populares o busca cualquier tema o
            artista al instante.
          </p>

          <form className="home__search-row" onSubmit={handleSearchSubmit}>
            <div className="home__search-input">
              <SearchBar value={query} onChange={handleQueryChange} />
            </div>
            <button type="submit" className="home__btn home__btn--primary">
              Buscar
            </button>
            <button
              type="button"
              className="home__btn home__btn--secondary"
              onClick={handleShowPopular}
            >
              Ver populares
            </button>
          </form>
        </section>

        <section className="home__catalog">
          <h2 className="home__section-title">
            {activeQuery ? 'Resultados de búsqueda' : 'Canciones populares'}
          </h2>

          {loading && (
            <p className="home__status">Cargando canciones...</p>
          )}

          {!loading && error && (
            <p className="home__status home__status--error">{error}</p>
          )}

          {!loading && !error && songs.length === 0 && (
            <p className="home__status">No se encontraron canciones</p>
          )}

          {!loading && !error && songs.length > 0 && (
            <div className="home__grid">
              {songs.map((song) => (
                <SongCard key={song.trackId} song={song} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="home__footer">
        Datos proporcionados por iTunes Search API
      </footer>
    </div>
  )
}

export default Home
