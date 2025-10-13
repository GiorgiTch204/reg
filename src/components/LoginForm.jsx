import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function LoginForm({ onSwitch }) {
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter email and password.')
      return
    }

    try {
      await login({ email: email.trim(), password })
    } catch (err) {
      setError(err.message || 'Login failed.')
    }
  }

  return (
    <div className="card" role="region" aria-label="Login">
      <h2>Login</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="label">
          Email
          <input
            className="input"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="someone@gmail.com"
          />
        </label>

        <label className="label">
          Password
          <input
            className="input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </label>

        <div className="form-actions">
          <button className="btn" type="submit">Login</button>
          <button type="button" className="link" onClick={onSwitch}>Create account</button>
        </div>

        {error && <div className="error">{error}</div>}
      </form>
    </div>
  )
}
