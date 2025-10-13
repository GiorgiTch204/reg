import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function MainPage() {
  const { user, logout } = useAuth()

  return (
    <div className="card" role="main">
      <h2>MainPage</h2>

      {user ? (
        <>
          <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>

          <div style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => logout()}>Logout</button>
          </div>
        </>
      ) : (
        <p>Loading user...</p>
      )}
    </div>
  )
}
