import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function RegisterForm({ onSwitch }) {
  const { register } = useAuth();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  function validate() {
    const e = {};
    if (!firstName.trim()) e.firstName = 'First name is required.';
    if (!lastName.trim()) e.lastName = 'Last name is required.';
    if (!username.trim()) e.username = 'Username is required.';
    if (!email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email.';
    if (!phone.trim()) e.phone = 'Phone number is required.';
    if (!password) e.password = 'Password is required.';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (password !== confirmPassword) e.confirmPassword = 'Passwords do not match.';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setSuccess('');

    const eobj = validate();
    if (Object.keys(eobj).length) {
      setErrors(eobj);
      return;
    }

    try {
      await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: username.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password
      });
      setSuccess('Registration successful! Please log in.');
      setTimeout(() => onSwitch(), 1000);
    } catch (err) {
      setErrors({ general: err.message });
    }
  }

  return (
    <div className="card">
      <h2>Create account</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>

        <label className="label">
          First name
          <input className="input" placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} />
          {errors.firstName && <div className="error">{errors.firstName}</div>}
        </label>

        <label className="label">
          Last name
          <input className="input" placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} />
          {errors.lastName && <div className="error">{errors.lastName}</div>}
        </label>

        <label className="label">
          Username
          <input className="input" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          {errors.username && <div className="error">{errors.username}</div>}
        </label>

        <label className="label">
          Email
          <input className="input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          {errors.email && <div className="error">{errors.email}</div>}
        </label>

        <label className="label">
          Phone
          <input className="input" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
          {errors.phone && <div className="error">{errors.phone}</div>}
        </label>

        <label className="label">
          Password
          <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          {errors.password && <div className="error">{errors.password}</div>}
        </label>

        <label className="label">
          Confirm Password
          <input className="input" type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
        </label>

        <div className="form-actions">
          <button className="btn" type="submit">Register</button>
          <button className="link" type="button" onClick={onSwitch}>Already have an account?</button>
        </div>

        {errors.general && <div className="error">{errors.general}</div>}
        {success && <div className="success">{success}</div>}

      </form>
    </div>
  );
}