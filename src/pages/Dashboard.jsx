import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { state } = useApp()
  let my = state.user.role === 'admin' ? state.shipments : state.shipments.filter(s => s.email === state.user.email)
  return (
    <div style={{ maxWidth: 900, margin: '20px auto', padding: 16 }}>
      <h1>Welcome, {state.user.name} </h1>
      <p style={{ color: '#666' }}>Role: {state.user.role} | Email: {state.user.email}</p>
      <Link to="/create"><button style={{ padding: 12, background: '#059669', color: '#fff', border: 'none', borderRadius: 6, margin: '14px 0' }}>+ New Shipment</button></Link>
      {my.length === 0 ? <p>Abhi koi shipment nahi hai. Pehli shipment book karo!</p> : my.map(s => (
        <div key={s.id} style={{ background: '#fff', padding: 14, marginBottom: 10, borderRadius: 8, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div><b>{s.id}</b> - {s.status}<br />{s.from} → {s.to} | {s.receiver} | Rs {s.price}</div>
          <Link to="/track"><button style={{ padding: '8px 12px', background: '#E0E7FF', border: 'none', borderRadius: 6 }}>Track</button></Link>
        </div>
      ))}
    </div>
  )
}
