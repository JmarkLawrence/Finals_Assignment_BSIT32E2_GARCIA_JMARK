import { NavLink } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

export default function Navbar() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <span className="brand">Finals Assignment</span>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link${isActive ? ' active-link' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-link${isActive ? ' active-link' : ''}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `nav-link${isActive ? ' active-link' : ''}`
            }
          >
            Contact
          </NavLink>
        </nav>
        <label>
          Theme:{' '}
          <select
            className="theme-select"
            value={theme}
            onChange={(e) => setTheme(e.target.value as typeof theme)}
          >
            <option value="midnight">Midnight</option>
            <option value="emerald">Emerald</option>
            <option value="solarized">Solarized</option>
          </select>
        </label>
      </div>
    </header>
  )
}
