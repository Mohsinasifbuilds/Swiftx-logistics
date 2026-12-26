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
    <nav style={{ background: '#064E3B', color: '#fff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>⚡ SwiftX</Link>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
        <Link to="/" style={link}>Home</Link>
        <Link to="/track" style={link}>Track</Link>
        {state.user && <Link to="/dashboard" style={link}>Dashboard</Link>}
        {state.user?.role === 'admin' && <Link to="/admin" style={link}>Admin Panel</Link>}
        {state.user ? (
          <>
            <span style={{ fontSize: 13 }}>Hi, {state.user.name}</span>
            <button onClick={logout} style={btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={link}>Login</Link>
            <Link to="/signup"><button style={btn}>Signup</button></Link>
          </>
        )}
      </div>
    </nav>
  )
}
const link = { color: '#fff', fontSize: 14 }
const btn = { padding: '7px 14px', background: '#fff', color: '#064E3B', border: 'none', borderRadius: 6, fontWeight: 'bold' }
