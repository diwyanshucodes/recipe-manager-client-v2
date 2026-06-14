import { createContext, useContext, useState } from 'react'
import type { User } from '../types'

interface AuthContextType {
  user: User | null
  token: string | null
  login: (token: string, user: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(
  JSON.parse(localStorage.getItem('user') || 'null')
)
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token')
  )

  function login(token: string, user: User) {
    // you fill — 4 lines
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user))  
    setToken(token)
    setUser(user)
    // setToken, setUser, localStorage.setItem token, localStorage.setItem user
  }

  function logout() {
    // you fill — 4 lines
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null)
    setUser(null)
    // setToken null, setUser null, localStorage.removeItem token, localStorage.removeItem user
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}