import { Link } from 'react-router-dom'
import { getArtworkUrl } from '../api/itunes.js'
import './SongCard.css'

function SongCard({ song }) {
  const { trackId, trackName, artistName, artworkUrl100, releaseDate } = song
  const year = releaseDate ? releaseDate.slice(0, 4) : ''
  const artworkUrl = getArtworkUrl(artworkUrl100)

  return (
    <Link to={`/cancion/${trackId}`} className="song-card-link">
      <article className="song-card">
        <div className="song-card__artwork">
          {artworkUrl ? (
            <img
              className="song-card__artwork-img"
              src={artworkUrl}
              alt={`Portada de ${trackName}`}
              loading="lazy"
            />
          ) : (
            <div
              className="song-card__artwork-placeholder"
              role="img"
              aria-label={`Sin portada disponible para ${trackName}`}
            >
              <svg
                className="song-card__artwork-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
              <span className="song-card__artwork-text">Sin portada</span>
            </div>
          )}
        </div>

        <div className="song-card__body">
          <h3 className="song-card__title">{trackName}</h3>
          <p className="song-card__artist">{artistName}</p>
          {year && <span className="song-card__year">{year}</span>}
        </div>
      </article>
    </Link>
  )
}

export default SongCard
