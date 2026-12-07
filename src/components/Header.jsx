import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/biblioteca', label: 'Biblioteca' },
]

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__brand">
          <span className="header__logo" aria-hidden="true">
            <svg
              className="header__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </span>
          <span className="header__title">Kodigo Music</span>
        </Link>

        <nav className="header__nav" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `header__nav-link${
                  isActive ? ' header__nav-link--active' : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
