import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = () => {
    // Nese fusha eshte bosh, shfaq error
    if (username.trim() === '') {
      setError('Shkruaj nje username!')
      return
    }

    login(username) // ruaje ne context
    navigate('/dashboard') // ridirektoje
  }

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2>Login</h2>

        <input
          style={styles.input}
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        {/* Error message — shfaqet vetem nese ka error */}
        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.btn} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  )
}

const styles = {
  page:  { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f0f0' },
  box:   { background: '#fff', padding: '2rem', borderRadius: '8px', width: '300px', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  input: { padding: '0.6rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem' },
  error: { color: 'red', margin: 0, fontSize: '0.875rem' },
  btn:   { padding: '0.65rem', background: '#222', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' },
}
