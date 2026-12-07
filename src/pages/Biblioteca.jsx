import { useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import './Biblioteca.css'

const STORAGE_KEY = 'kodigo-music-library'

function getInitialLibrary() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function validateFields({ titulo, artista, album, anio }) {
  const errors = {}

  if (!titulo || titulo.trim().length < 2) {
    errors.titulo = 'El título es obligatorio (mínimo 2 caracteres).'
  }

  if (!artista || artista.trim().length < 2) {
    errors.artista = 'El artista es obligatorio (mínimo 2 caracteres).'
  }

  if (album && album.trim().length > 80) {
    errors.album = 'El álbum no puede superar los 80 caracteres.'
  }

  if (anio && !/^\d{4}$/.test(anio.trim())) {
    errors.anio = 'El año debe tener 4 dígitos (ej. 2025).'
  }

  return errors
}

function Biblioteca() {
  const [songs, setSongs] = useState(getInitialLibrary)
  const [formData, setFormData] = useState({
    titulo: '',
    artista: '',
    album: '',
    anio: '',
  })
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs))
  }, [songs])

  function handleInputChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setSuccessMessage(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = validateFields(formData)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setSuccessMessage(null)
      return
    }

    const newSong = {
      id: crypto.randomUUID(),
      titulo: formData.titulo.trim(),
      artista: formData.artista.trim(),
      album: formData.album?.trim() || '',
      anio: formData.anio?.trim() || '',
    }

    setSongs((prev) => [...prev, newSong])
    setFormData({ titulo: '', artista: '', album: '', anio: '' })
    setErrors({})
    setSuccessMessage(`"${newSong.titulo}" se agregó a tu biblioteca.`)
  }

  function handleDelete(id) {
    setSongs((prev) => prev.filter((song) => song.id !== id))
    setSuccessMessage(null)
  }

  return (
    <div className="biblioteca">
      <Header />

      <main className="biblioteca__main">
        <section className="biblioteca__hero">
          <h1 className="biblioteca__title">Tu biblioteca</h1>
          <p className="biblioteca__subtitle">
            Agrega canciones manualmente para armar tu propia colección.
          </p>
        </section>

        <section className="biblioteca__form-section">
          <h2 className="biblioteca__form-title">Agregar canción</h2>

          <form className="biblioteca__form" onSubmit={handleSubmit} noValidate>
            <div className="biblioteca__field">
              <label className="biblioteca__label" htmlFor="titulo">
                Título *
              </label>
              <input
                className={`biblioteca__input${
                  errors.titulo ? ' biblioteca__input--error' : ''
                }`}
                type="text"
                id="titulo"
                name="titulo"
                placeholder="Ej. Hips Don't Lie"
                value={formData.titulo}
                onChange={handleInputChange}
              />
              {errors.titulo && (
                <p className="biblioteca__error" role="alert">
                  {errors.titulo}
                </p>
              )}
            </div>

            <div className="biblioteca__field">
              <label className="biblioteca__label" htmlFor="artista">
                Artista *
              </label>
              <input
                className={`biblioteca__input${
                  errors.artista ? ' biblioteca__input--error' : ''
                }`}
                type="text"
                id="artista"
                name="artista"
                placeholder="Ej. Shakira"
                value={formData.artista}
                onChange={handleInputChange}
              />
              {errors.artista && (
                <p className="biblioteca__error" role="alert">
                  {errors.artista}
                </p>
              )}
            </div>

            <div className="biblioteca__field">
              <label className="biblioteca__label" htmlFor="album">
                Álbum (opcional)
              </label>
              <input
                className={`biblioteca__input${
                  errors.album ? ' biblioteca__input--error' : ''
                }`}
                type="text"
                id="album"
                name="album"
                placeholder="Ej. Oral Fixation, Vol. 2"
                value={formData.album}
                onChange={handleInputChange}
              />
              {errors.album && (
                <p className="biblioteca__error" role="alert">
                  {errors.album}
                </p>
              )}
            </div>

            <div className="biblioteca__field">
              <label className="biblioteca__label" htmlFor="anio">
                Año (opcional)
              </label>
              <input
                className={`biblioteca__input${
                  errors.anio ? ' biblioteca__input--error' : ''
                }`}
                type="text"
                id="anio"
                name="anio"
                inputMode="numeric"
                placeholder="Ej. 2005"
                value={formData.anio}
                onChange={handleInputChange}
              />
              {errors.anio && (
                <p className="biblioteca__error" role="alert">
                  {errors.anio}
                </p>
              )}
            </div>

            <button type="submit" className="biblioteca__submit">
              Agregar a la biblioteca
            </button>
          </form>

          {successMessage && (
            <p className="biblioteca__success" role="status">
              ✔ {successMessage}
            </p>
          )}
        </section>

        <section className="biblioteca__list-section">
          <h2 className="biblioteca__form-title">
            Mis canciones ({songs.length})
          </h2>

          {songs.length === 0 ? (
            <p className="biblioteca__empty">
              Tu biblioteca está vacía. Agrega tu primera canción con el
              formulario de arriba.
            </p>
          ) : (
            <ul className="biblioteca__list">
              {songs.map((song) => (
                <li key={song.id} className="biblioteca__item">
                  <div className="biblioteca__item-info">
                    <span className="biblioteca__item-title">
                      {song.titulo}
                    </span>
                    <span className="biblioteca__item-artist">
                      {song.artista}
                      {song.album ? ` · ${song.album}` : ''}
                      {song.anio ? ` · ${song.anio}` : ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="biblioteca__delete"
                    onClick={() => handleDelete(song.id)}
                    aria-label={`Eliminar ${song.titulo}`}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="biblioteca__footer">
        Kodigo Music — Proyecto de clase
      </footer>
    </div>
  )
}

export default Biblioteca
