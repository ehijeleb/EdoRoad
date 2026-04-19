import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Demo credentials — replace with real API calls in production
const USERS = [
  { id: 1, name: 'Admin User',   email: 'admin@edoworks.gov.ng', password: 'admin123',  role: 'admin' },
  { id: 2, name: 'Field Officer', email: 'officer@edoworks.gov.ng', password: 'officer123', role: 'viewer' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('edo_user')) } catch { return null }
  })

  useEffect(() => {
    if (user) localStorage.setItem('edo_user', JSON.stringify(user))
    else localStorage.removeItem('edo_user')
  }, [user])

  function login(email, password) {
    const match = USERS.find(u => u.email === email && u.password === password)
    if (!match) return { error: 'Invalid email or password.' }
    const { password: _, ...safe } = match
    setUser(safe)
    return { ok: true }
  }

  function logout() { setUser(null) }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() { return useContext(AuthContext) }
