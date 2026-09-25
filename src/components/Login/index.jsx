import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { FiUser, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi'
import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showErrorMsg, setShowErrorMsg] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = token => {
    Cookies.set('jwt_token', token, { expires: 30 })
    navigate('/', { replace: true })
  }

  const onSubmitFailure = message => {
    setShowErrorMsg(true)
    setErrorMsg(message)
  }

  const handleFillDemoCredentials = () => {
    setUsername('rahul')
    setPassword('rahul@2021')
    setShowErrorMsg(false)
  }

  const onSubmitForm = async event => {
    event.preventDefault()
    setIsLoading(true)
    setShowErrorMsg(false)

    const apiUrl = 'https://apis.ccbp.in/login'
    const userDetails = { username, password }
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()
      setIsLoading(false)
      if (response.ok) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch {
      setIsLoading(false)
      onSubmitFailure('Something went wrong. Please try again later.')
    }
  }

  return (
    <div className="login-route-container">
      <div className="login-banner-container">
        <img
          src="https://res.cloudinary.com/dv7ozkito/image/upload/v1763966540/Rectangle_1467_gyepoq.png"
          alt="website login"
          className="login-website-banner-img"
        />
        <div className="login-banner-overlay">
          <div className="login-banner-content">
            <span className="login-quote-badge">Curated Library</span>
            <h2 className="login-quote-title">"Books are a uniquely portable magic."</h2>
            <p className="login-quote-author">— Stephen King</p>
          </div>
        </div>
      </div>

      <div className="login-form-wrapper">
        <form className="login-form-card" onSubmit={onSubmitForm}>
          <div className="login-brand-header">
            <img
              src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764069506/Group_7731_2_wm5z2i.png"
              alt="login website logo"
              className="login-website-logo"
            />
            <h1 className="login-welcome-title">Welcome Back</h1>
            <p className="login-welcome-sub">Sign in to explore thousands of curated books</p>
          </div>

          <div className="login-input-group">
            <label htmlFor="username" className="login-label">
              Username*
            </label>
            <div className="login-input-field-wrapper">
              <FiUser className="login-field-icon" />
              <input
                id="username"
                type="text"
                className="login-input"
                value={username}
                placeholder="Enter username"
                onChange={e => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="password" className="login-label">
              Password*
            </label>
            <div className="login-input-field-wrapper">
              <FiLock className="login-field-icon" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="login-input"
                value={password}
                placeholder="Enter password"
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* Quick Demo Credentials Pill */}
          <div className="demo-credentials-card" onClick={handleFillDemoCredentials}>
            <div className="demo-text-block">
              <span className="demo-badge">Demo Account</span>
              <span className="demo-creds">rahul / rahul@2021</span>
            </div>
            <button type="button" className="demo-fill-btn">
              Auto Fill
            </button>
          </div>

          {showErrorMsg && (
            <div className="login-error-alert">
              <p className="login-error-msg">{errorMsg}</p>
            </div>
          )}

          <button
            type="submit"
            className="login-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="btn-spinner-wrapper">
                <span className="btn-mini-spinner" />
                <span>Logging in...</span>
              </span>
            ) : (
              <span className="btn-content-wrapper">
                <span>Login</span>
                <FiArrowRight className="btn-arrow-icon" />
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
