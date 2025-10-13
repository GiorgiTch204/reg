import React, { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import MainPage from './components/MainPage'

function InnerApp() {
  const { user, logout } = useAuth()
  const [view, setView] = useState('login') 

  React.useEffect(() => {
    if (user) setView('main')
  }, [user])

  return (
    <div className="app-root">
      <header className="topbar">
        <h1 className="logo">Registration</h1>
        <nav className="nav">
          {!user && (
            <>
              <button
                className={view === 'login' ? 'btn active' : 'btn'}
                onClick={() => setView('login')}
              >
                Login
              </button>
              <button
                className={view === 'register' ? 'btn active' : 'btn'}
                onClick={() => setView('register')}
              >
                Register
              </button>
            </>
          )}

          {user && (
            <>
              <span className="welcome">Welcome, {user.firstName}</span>
              <button className="btn" onClick={() => { logout(); setView('login') }}>
                Logout
              </button>
            </>
          )}
        </nav>
      </header>

      <main className="container">
        {!user && view === 'login' && <LoginForm onSwitch={() => setView('register')} />}
        {!user && view === 'register' && <RegisterForm onSwitch={() => setView('login')} />}
        {user && <MainPage />}
      </main>

      <footer className="footer">
          Authorization
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  )
}
