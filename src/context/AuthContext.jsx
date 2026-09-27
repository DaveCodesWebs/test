import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // null = nuk jemi logged in

  const login = (username) => {
    setUser({ username }) // ruajme username-in ne state
  }

  const logout = () => {
    setUser(null) // fshijme state-in
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
