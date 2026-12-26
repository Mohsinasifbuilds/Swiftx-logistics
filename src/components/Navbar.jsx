import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  function logout() {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem('swiftx_user')
    navigate('/login')
  }
  return (
    <nav style={{ background: '#065F46', padding: '14px 20px', position: 'sticky', top: 0, zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <Link to="/" style={{ color: '#fff', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px' }}>⚡ SwiftX</Link>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <Link to="/" style={link}>Home</Link>
          <Link to="/track" style={link}>Track</Link>
          {state.user && <Link to="/dashboard" style={link}>Dashboard</Link>}
          {state.user?.role === 'admin' && <Link to="/admin" style={link}>Admin</Link>}
          {state.user ? (
            <button onClick={logout} style={btnWhite}>Logout</button>
          ) : (
            <>
              <Link to="/login" style={link}>Login</Link>
              <Link to="/signup"><button style={btnWhite}>Signup</button></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
const link = { color: '#E7F5EF', fontSize: 14, fontWeight: 500 }
const btnWhite = { padding: '8px 16px', background: '#fff', color: '#065F46', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 }
