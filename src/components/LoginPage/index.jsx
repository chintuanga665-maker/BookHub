import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()

  const token = Cookies.get('jwt_token')
  if (token !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, { expires: 30 })
    navigate('/', { replace: true })
  }

  const onSubmitFailure = errorMessage => {
    setShowSubmitError(true)
    setErrorMsg(errorMessage)
  }

  const onSubmitForm = async event => {
    event.preventDefault()
    const apiUrl = 'https://apis.ccbp.in/login'
    const userDetails = { username, password }
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()
      if (response.ok) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="login-route-container">
      <img
        src="https://res.cloudinary.com/dv7ozkito/image/upload/v1763966540/Rectangle_1467_gyepoq.png"
        alt="website login"
        className="login-website-banner-img"
      />
      <div className="login-form-wrapper">
        <form className="login-form-card" onSubmit={onSubmitForm}>
          <img
            src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764069506/Group_7731_2_wm5z2i.png"
            alt="login website logo"
            className="login-website-logo"
          />

          <div className="login-input-group">
            <label htmlFor="username" className="login-label">
              Username*
            </label>
            <input
              id="username"
              type="text"
              className="login-input"
              value={username}
              placeholder="Username"
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="login-input-group">
            <label htmlFor="password" className="login-label">
              Password*
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              value={password}
              placeholder="Password"
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {showSubmitError && (
            <p className="login-error-msg">{errorMsg}</p>
          )}

          <button type="submit" className="login-submit-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
