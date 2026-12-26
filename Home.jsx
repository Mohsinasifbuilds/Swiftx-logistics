import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Home() {
  const [trackId, setTrackId] = useState('')
  const navigate = useNavigate()
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 16 }}>
      <div style={{ background: '#064E3B', color: '#fff', padding: 30, borderRadius: 12, textAlign: 'center' }}>
        <h1>Pakistan Ki Sab Se Tez Delivery ⚡</h1>
        <p>Karachi se Khyber tak, 24-72 hours me delivery. Live price, no hidden charges.</p>
        <div style={{ display: 'flex', gap: 8, maxWidth: 500, margin: '18px auto' }}>
          <input style={{ flex: 1, padding: 12, borderRadius: 6, border: 'none' }} placeholder="Tracking ID - SX-284739" value={trackId} onChange={e => setTrackId(e.target.value)} />
          <button onClick={() => navigate('/track')} style={{ padding: '12px 18px', background: '#F59E0B', border: 'none', borderRadius: 6, fontWeight: 'bold' }}>Track</button>
        </div>
        <Link to="/signup"><button style={{ padding: '12px 22px', background: '#fff', border: 'none', borderRadius: 6, fontWeight: 'bold' }}>Free Signup → Shipment Book Karo</button></Link>
      </div>
      <h2 style={{ marginTop: 24 }}>Services</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
        <div style={card}><h3>Standard</h3><p>2-3 Din | Rs 250 se</p><p>COD + Tracking</p></div>
        <div style={card}><h3>Express</h3><p>24 Hours | +Rs 250</p><p>Priority Delivery</p></div>
        <div style={card}><h3>Overnight</h3><p>Same City | +Rs 500</p><p>Subah book, shaam deliver</p></div>
      </div>
      <h2 style={{ marginTop: 24 }}>SwiftX vs TCS vs 【entity-DHL¦canonical_name=DHL】 (Karachi-Lahore, 1kg)</h2>
      <table style={{ width: '100%', background: '#fff', borderCollapse: 'collapse' }}>
        <tbody>
          <tr style={{ background: '#ECFDF5' }}><th style={th}>Service</th><th style={th}>Price</th><th style={th}>Time</th></tr>
          <tr><td style={td}><b>SwiftX</b></td><td style={td}>Rs 570</td><td style={td}>24h</td></tr>
          <tr><td style={td}>TCS</td><td style={td}>Rs 650</td><td style={td}>2-3 Din</td></tr>
          <tr><td style={td}>【entity-DHL¦canonical_name=DHL】</td><td style={td}>Rs 1200</td><td style={td}>1-2 Din</td></tr>
        </tbody>
      </table>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginTop: 20 }}>
        <h3>Why SwiftX?</h3>
        <p>TCS slow hai, 【entity-DHL¦canonical_name=DHL】 mehenga hai. SwiftX Pakistan ke liye bana hai: Live Price, 【entity-JazzCash¦canonical_name=JazzCash】 / COD, WhatsApp Tracking.</p>
      </div>
    </div>
  )
}
const card = { background: '#fff', padding: 16, borderRadius: 8 }
const th = { padding: 10, textAlign: 'left', borderBottom: '1px solid #ddd' }
const td = { padding: 10, borderBottom: '1px solid #eee' }
