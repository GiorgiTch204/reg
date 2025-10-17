import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function MainPage() {
  const { user, logout } = useAuth();

  return (
<<<<<<< HEAD
    <div className="card">
      <h2>Main Page</h2>
=======
    <div className="card" role="main">
      <h2>Main Page</h2>

>>>>>>> 94c6b1d8e5f37fb1fa4790a9380460475d82984c
      {user ? (
        <>
          <p><strong>Full Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <button className="btn" onClick={logout}>Logout</button>
        </>
      ) : (
        <p>Loading user...</p>
      )}
    </div>
  );
}
