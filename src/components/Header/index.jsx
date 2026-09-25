import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'
import { GiHamburgerMenu } from 'react-icons/gi'
import { AiFillCloseCircle } from 'react-icons/ai'
import { FiHome, FiBookOpen, FiLogOut } from 'react-icons/fi'
import './index.css'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const isHomeActive = location.pathname === '/'
  const isShelfActive = location.pathname === '/shelf'

  return (
    <header className={`header-navbar ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="header-desktop-container">
        <Link to="/" className="header-logo-link" aria-label="BookHub Home">
          <div className="logo-badge-wrapper">
            <img
              src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764069506/Group_7731_2_wm5z2i.png"
              alt="website logo"
              className="website-header-logo"
            />
          </div>
        </Link>
        <nav aria-label="Desktop navigation">
          <ul className="header-nav-list-desktop">
            <li className="header-nav-item">
              <Link
                to="/"
                className={`header-nav-link ${isHomeActive ? 'active-nav-link' : ''}`}
              >
                <FiHome className="nav-icon" />
                <span>Home</span>
              </Link>
            </li>
            <li className="header-nav-item">
              <Link
                to="/shelf"
                className={`header-nav-link ${isShelfActive ? 'active-nav-link' : ''}`}
              >
                <FiBookOpen className="nav-icon" />
                <span>Bookshelves</span>
              </Link>
            </li>
            <li className="header-nav-item">
              <button
                type="button"
                className="logout-button"
                onClick={onClickLogout}
              >
                <FiLogOut className="logout-icon" />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className="header-mobile-container">
        <div className="header-mobile-bar">
          <Link to="/" className="header-logo-link" aria-label="BookHub Home">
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
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <AiFillCloseCircle className="mobile-menu-icon" size={26} />
            ) : (
              <GiHamburgerMenu className="mobile-menu-icon" size={24} />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="header-mobile-dropdown-wrapper">
            <div
              className="header-mobile-backdrop"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="header-mobile-dropdown">
              <ul className="header-nav-list-mobile">
                <li className="header-nav-item-mobile">
                  <Link
                    to="/"
                    className={`header-nav-link-mobile ${isHomeActive ? 'active-nav-link' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <FiHome className="mobile-nav-icon" />
                    <span>Home</span>
                  </Link>
                </li>
                <li className="header-nav-item-mobile">
                  <Link
                    to="/shelf"
                    className={`header-nav-link-mobile ${isShelfActive ? 'active-nav-link' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <FiBookOpen className="mobile-nav-icon" />
                    <span>Bookshelves</span>
                  </Link>
                </li>
                <li className="header-nav-item-mobile header-mobile-logout-item">
                  <button
                    type="button"
                    className="logout-button mobile-logout-btn"
                    onClick={onClickLogout}
                  >
                    <FiLogOut className="logout-icon" />
                    <span>Logout</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
