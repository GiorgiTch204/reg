import React, { createContext, useContext, useEffect, useState } from 'react'

const USERS_KEY = 'app_users_v1'
const SESSION_KEY = 'app_session_v1'

const AuthContext = createContext(null)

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

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = getSessionUserId()
    if (id) {
      const users = readUsers()
      const u = users.find(x => x.id === id) || null
      setUser(u)
    }
    setLoading(false)
  }, [])

  function register({ firstName, lastName, username, email, phone, password }) {
    const users = readUsers()

    const conflict = users.find(u => u.phone === phone || u.email === email || u.username === username)
    if (conflict) {
      if (conflict.username === username)
        throw new Error('Username already taken.')
      if (conflict.email === email)
        throw new Error('Email already registered.')
      if (conflict.phone === phone)
        throw new Error('Phone number already used.')
    }

    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      username,
      email,
      phone,
      password
    }

    users.push(newUser)
    writeUsers(users)

    // don’t auto-login, just save
    return newUser
  }

  function login({ email, password }) {
    const users = readUsers()
    const found = users.find(u => u.email === email)
    if (!found) throw new Error('No user found with this email.')
    if (found.password !== password) throw new Error('Incorrect password.')

    setSession(found.id)
    setUser(found)
    return found
  }

  function logout() {
    clearSession()
    setUser(null)
  }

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

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
