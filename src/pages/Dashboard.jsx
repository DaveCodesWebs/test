import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Lista e users — ketu do bejme map()
const USERS = [
  { id: 1, name: 'David',  role: 'admin' },
  { id: 2, name: 'Alice',  role: 'user'  },
  { id: 3, name: 'Bob',    role: 'user'  },
  { id: 4, name: 'Ergys',  role: 'admin' },
  { id: 5, name: 'Sara',   role: 'user'  },
]

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // State per filterin — 'all', 'user', ose 'admin'
  const [filter, setFilter] = useState('all')

  const handleLogout = () => {
    logout()           // fshij state-in
    navigate('/login') // ridirektoje
  }

  // Filtro listen bazuar ne butonin e zgjedhur
  const filteredUsers = USERS.filter(u => {
    if (filter === 'all') return true
    return u.role === filter
  })

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <span>👋 Welcome, <strong>{user?.username}</strong>!</span>
        <button style={styles.logoutBtn} onClick={handleLogout}>Log out</button>
      </div>

      {/* Butona filter */}
      <div style={styles.filters}>
        <button style={filter === 'all'   ? styles.activeBtn : styles.btn} onClick={() => setFilter('all')}>All</button>
        <button style={filter === 'user'  ? styles.activeBtn : styles.btn} onClick={() => setFilter('user')}>User</button>
        <button style={filter === 'admin' ? styles.activeBtn : styles.btn} onClick={() => setFilter('admin')}>Admin</button>
      </div>

      {/* Lista e users me map() */}
      <ul style={styles.list}>
        {filteredUsers.map(u => (
          <li key={u.id} style={styles.item}>
            <span>{u.name}</span>
            <span style={styles.role}>{u.role}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const styles = {
  page:      { maxWidth: '500px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' },
  header:    { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  logoutBtn: { padding: '0.4rem 0.9rem', background: '#e00', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  filters:   { display: 'flex', gap: '0.5rem', marginBottom: '1rem' },
  btn:       { padding: '0.4rem 1rem', background: '#eee', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' },
  activeBtn: { padding: '0.4rem 1rem', background: '#222', color: '#fff', border: '1px solid #222', borderRadius: '4px', cursor: 'pointer' },
  list:      { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  item:      { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: '#f9f9f9', border: '1px solid #e5e5e5', borderRadius: '6px' },
  role:      { fontSize: '0.75rem', background: '#222', color: '#fff', padding: '0.2rem 0.5rem', borderRadius: '99px' },
}
