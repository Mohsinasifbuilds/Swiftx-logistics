import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { dispatch } = useApp()
  const navigate = useNavigate()

  function handleLogin(e) {
    e.preventDefault()
    let em = email.toLowerCase().trim()
    if (em === 'admin@swiftx.pk' && password === 'admin123') {
      dispatch({ type: 'LOGIN', payload: { name: 'Admin', email: em, role: 'admin' } })
      navigate('/admin'); return
    }
    if (em === 'user@swiftx.pk' && password === 'user123') {
      dispatch({ type: 'LOGIN', payload: { name: 'Ahmed Khan', email: em, role: 'customer' } })
      navigate('/dashboard'); return
    }
    let saved = JSON.parse(localStorage.getItem('swiftx_users') || '[]')
    let found = saved.find(u => u.email === em && u.password === password)
    if (found) {
      dispatch({ type: 'LOGIN', payload: { name: found.name, email: found.email, role: 'customer' } })
      navigate('/dashboard')
    } else {
      setError('Email ya password ghalat hai.')
    }
  }

  return (
    <div style={box}>
      <h2>Login Karo</h2>
      <div style={{ background: '#ECFDF5', padding: 10, borderRadius: 6, fontSize: 13 }}>
        <b>Demo:</b><br />Admin: admin@swiftx.pk / admin123<br />Customer: user@swiftx.pk / user123
      </div>
      <form onSubmit={handleLogin} style={{ marginTop: 14 }}>
        <input style={input} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input style={input} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <p style={{ color: 'red', fontSize: 13 }}>{error}</p>}
        <button style={btn}>Login →</button>
      </form>
      <p style={{ fontSize: 13, marginTop: 12 }}>Naya ho? <Link to="/signup">Signup Karo</Link></p>
    </div>
  )
}
const box = { maxWidth: 420, margin: '40px auto', padding: 20, background: '#fff', borderRadius: 10 }
const input = { width: '100%', padding: 12, marginBottom: 10, border: '1px solid #ddd', borderRadius: 6 }
const btn = { width: '100%', padding: 12, background: '#059669', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 'bold' }
