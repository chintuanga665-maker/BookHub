import { Link } from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-route-container">
    <div className="not-found-content-card">
      <img
        src="https://res.cloudinary.com/dv7ozkito/image/upload/v1763543231/Group_7484_1_wamenx.png"
        alt="not found"
        className="not-found-image"
      />
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-desc">
        we are sorry, the page you requested could not be found,Please go back to the homepage.
      </p>
      <Link to="/" className="not-found-home-link">
        <button type="button" className="not-found-btn">
          Go Back to Home
        </button>
      </Link>
    </div>
  </div>
)

export default NotFound
