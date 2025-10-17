import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginForm({ onSwitch }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }

    try {
      await login({ email, password });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>

        <label className="label">
          Email
          <input
            className="input"
            type="email"
            placeholder="someone@gmail.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </label>

        <label className="label">
          Password
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </label>

        <div className="form-actions">
          <button className="btn" type="submit">Login</button>
          <button className="link" type="button" onClick={onSwitch}>Create account</button>
        </div>

        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
}