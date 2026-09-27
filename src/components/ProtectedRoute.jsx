import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user } = useAuth()

  // Nese nuk jemi logged in, ridirektoje ne /login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}
