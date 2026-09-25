import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'
import { GiHamburgerMenu } from 'react-icons/gi'
import { AiFillCloseCircle } from 'react-icons/ai'
import './index.css'

const HeaderComponent = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const isHomeActive = location.pathname === '/'
  const isShelfActive = location.pathname === '/shelf'

  return (
    <header className="header-navbar">
      <div className="header-desktop-container">
        <Link to="/" className="header-logo-link">
          <img
            src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764069506/Group_7731_2_wm5z2i.png"
            alt="website logo"
            className="website-header-logo"
          />
        </Link>
        <ul className="header-nav-list-desktop">
          <li className="header-nav-item">
            <Link
              to="/"
              className={`header-nav-link ${isHomeActive ? 'active-nav-link' : ''}`}
            >
              Home
            </Link>
          </li>
          <li className="header-nav-item">
            <Link
              to="/shelf"
              className={`header-nav-link ${isShelfActive ? 'active-nav-link' : ''}`}
            >
              Bookshelves
            </Link>
          </li>
          <li className="header-nav-item">
            <button
              type="button"
              className="logout-button"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

      <div className="header-mobile-container">
        <div className="header-mobile-bar">
          <Link to="/" className="header-logo-link">
            <img
              src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764069506/Group_7731_2_wm5z2i.png"
              alt="website logo"
              className="website-header-logo"
            />
          </Link>
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <AiFillCloseCircle className="mobile-menu-icon" size={24} />
            ) : (
              <GiHamburgerMenu className="mobile-menu-icon" size={24} />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="header-mobile-dropdown">
            <ul className="header-nav-list-mobile">
              <li className="header-nav-item-mobile">
                <Link
                  to="/"
                  className={`header-nav-link-mobile ${isHomeActive ? 'active-nav-link' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li className="header-nav-item-mobile">
                <Link
                  to="/shelf"
                  className={`header-nav-link-mobile ${isShelfActive ? 'active-nav-link' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Bookshelves
                </Link>
              </li>
              <li className="header-nav-item-mobile">
                <button
                  type="button"
                  className="logout-button mobile-logout-btn"
                  onClick={onClickLogout}
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}

export default HeaderComponent
