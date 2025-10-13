import React, { createContext, useContext, useEffect, useState } from 'react'

const USERS_KEY = 'app_users_v1'
const SESSION_KEY = 'app_session_v1'

const AuthContext = createContext(null)

//localStorage Helpers
function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function setSession(userId) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: userId }))
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

function getSessionUserId() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const { id } = JSON.parse(raw)
    return id
  } catch {
    return null
  }
}

// Authorization Provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Loading session
  useEffect(() => {
    const id = getSessionUserId()
    if (id) {
      const users = readUsers()
      const u = users.find(x => x.id === id) || null
      setUser(u)
    }
    setLoading(false)
  }, [])

  //Register
  function register({ firstName, lastName, email, phone, password }) {
    const users = readUsers()

    const conflict = users.find(u => u.phone === phone || u.email === email)
    if (conflict) {
      if (conflict.phone === phone && conflict.email === email) {
        throw new Error('A user with this phone and email already exists.')
      } else if (conflict.phone === phone) {
        throw new Error('A user with this phone already exists.')
      } else {
        throw new Error('A user with this email already exists.')
      }
    }

    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      phone,
      password
    }

    users.push(newUser)
    writeUsers(users)

    setSession(newUser.id)
    setUser(newUser)
    return newUser
  }

  //Login
  function login({ email, password }) {
    const users = readUsers()
    const found = users.find(u => u.email === email)
    if (!found) throw new Error('No user found with this email.')
    if (found.password !== password) throw new Error('Incorrect password.')

    setSession(found.id)
    setUser(found)
    return found
  }

  // Logout
  function logout() {
    clearSession()
    setUser(null)
  }

  //Profile
  function updateProfile(updates = {}) {
    if (!user) return null

    const users = readUsers()
    const idx = users.findIndex(u => u.id === user.id)
    if (idx === -1) return null

    users[idx] = { ...users[idx], ...updates }
    writeUsers(users)
    setUser(users[idx])
    return users[idx]
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

//Hook
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
