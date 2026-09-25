import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'
import './index.css'

const Footer = () => (
  <footer className="footer-container">
    <div className="footer-card">
      <div className="footer-icons-group">
        <button type="button" className="footer-icon-btn google-btn" aria-label="Google">
          <FaGoogle className="footer-social-icon" />
        </button>
        <button type="button" className="footer-icon-btn twitter-btn" aria-label="Twitter">
          <FaTwitter className="footer-social-icon" />
        </button>
        <button type="button" className="footer-icon-btn instagram-btn" aria-label="Instagram">
          <FaInstagram className="footer-social-icon" />
        </button>
        <button type="button" className="footer-icon-btn youtube-btn" aria-label="YouTube">
          <FaYoutube className="footer-social-icon" />
        </button>
      </div>
      <p className="contact-heading">Contact Us</p>
      <p className="footer-tagline">
        Discover, track, and share your reading journey with BookHub.
      </p>
    </div>
  </footer>
)

export default Footer
