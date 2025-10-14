import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function MainPage() {
  const { user, logout } = useAuth()

  return (
    <div className="card" role="main">
      <h2>Main Page</h2>

      {user ? (
        <>
          <p><strong>Full Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Username:</strong> {user.username}</p>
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
