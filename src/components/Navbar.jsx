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
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="logo"> SwiftX</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/track">Track</Link>
          {state.user && <Link to="/dashboard">Dashboard</Link>}
          {state.user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          {state.user ? <button onClick={logout} className="btn-white">Logout</button> :
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="btn-black">Signup</Link>
          </>}
        </div>
      </div>
    </header>
  )
}
