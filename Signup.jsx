import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { dispatch } = useApp()
  const navigate = useNavigate()

  function handleSignup(e) {
    e.preventDefault()
    let users = JSON.parse(localStorage.getItem('swiftx_users') || '[]')
    if (users.find(u => u.email === email.toLowerCase())) {
      setError('Ye email pehle se registered hai. Login karo.')
      return
    }
    let newUser = { name, email: email.toLowerCase(), password, role: 'customer' }
    users.push(newUser)
    localStorage.setItem('swiftx_users', JSON.stringify(users))
    dispatch({ type: 'LOGIN', payload: { name, email: newUser.email, role: 'customer' } })
    navigate('/dashboard')
  }

  return (
    <div style={box}>
      <h2>Create Account</h2>
      <p style={{ color: '#666', fontSize: 13 }}>SwiftX me welcome! Account banao aur shipment book karo.</p>
      <form onSubmit={handleSignup} style={{ marginTop: 16 }}>
        <input style={input} placeholder="Poora Naam" value={name} onChange={e => setName(e.target.value)} required />
        <input style={input} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input style={input} type="password" placeholder="Password (min 6 char)" minLength="6" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <p style={{ color: 'red', fontSize: 13 }}>{error}</p>}
        <button style={btn}>Signup →</button>
      </form>
      <p style={{ fontSize: 13, marginTop: 12 }}>Pehle se account hai? <Link to="/login">Login Karo</Link></p>
    </div>
  )
}
const box = { maxWidth: 420, margin: '40px auto', padding: 20, background: '#fff', borderRadius: 10 }
const input = { width: '100%', padding: 12, marginBottom: 10, border: '1px solid #ddd', borderRadius: 6 }
const btn = { width: '100%', padding: 12, background: '#059669', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 'bold' }
