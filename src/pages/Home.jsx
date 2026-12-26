import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Home() {
  const [trackId, setTrackId] = useState('')
  const navigate = useNavigate()
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 16px 40px' }}>
      
      {/* HERO */}
      <div style={{ background: '#065F46', color: '#fff', padding: '40px 24px', borderRadius: 20, textAlign: 'center' }}>
        <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, color: '#FDE68A' }}>PAKISTAN'S FASTEST DELIVERY</p>
        <h1 style={{ margin: '10px 0 8px', fontSize: 34 }}>Karachi se Khyber tak,<br />24-72 hours delivery</h1>
        <p style={{ color: '#D1FAE5', maxWidth: 520, margin: '0 auto' }}>Live price, no hidden charges. COD, 【entity-JazzCash¦canonical_name=JazzCash】 aur WhatsApp tracking ke saath.</p>
        <div style={{ display: 'flex', gap: 8, maxWidth: 520, margin: '22px auto 0' }}>
          <input style={{ flex: 1, padding: '13px 14px', borderRadius: 10, border: 'none', background: '#fff' }} placeholder="Tracking ID - SX-284739" value={trackId} onChange={e => setTrackId(e.target.value)} />
          <button onClick={() => navigate('/track')} style={{ padding: '13px 20px', background: '#F59E0B', border: 'none', borderRadius: 10, fontWeight: 700 }}>Track</button>
        </div>
        <Link to="/signup"><button style={{ marginTop: 16, padding: '12px 22px', background: '#fff', color: '#065F46', border: 'none', borderRadius: 10, fontWeight: 700 }}>Free Signup - Shipment Book Karo</button></Link>
      </div>

      {/* SERVICES - Ab 1 line me nahi, saaf cards */}
      <h2 style={{ margin: '32px 0 14px' }}>Services</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
        <div style={card}><div style={icon}>📦</div><h3>Standard</h3><p style={muted}>2-3 Din delivery</p><b style={{ color: '#065F46' }}>Rs 250 se shuru</b><p style={muted}>COD + Live Tracking</p></div>
        <div style={card}><div style={icon}>⚡</div><h3>Express</h3><p style={muted}>24 Hours delivery</p><b style={{ color: '#065F46' }}>+ Rs 250</b><p style={muted}>Priority Delivery</p></div>
        <div style={card}><div style={icon}>🌙</div><h3>Overnight</h3><p style={muted}>Same City delivery</p><b style={{ color: '#065F46' }}>+ Rs 500</b><p style={muted}>Subah book, shaam deliver</p></div>
      </div>

      {/* COMPARISON */}
      <h2 style={{ margin: '32px 0 14px' }}>SwiftX vs TCS vs 【entity-DHL¦canonical_name=DHL】</h2>
      <p style={{ color: '#64748B', marginBottom: 12 }}>Karachi - Lahore, 1kg parcel</p>
      <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #E2E8F0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <tbody>
            <tr style={{ background: '#ECFDF5' }}><th style={th}>Service</th><th style={th}>Price</th><th style={th}>Time</th></tr>
            <tr><td style={td}><b>⚡ SwiftX</b></td><td style={td}><b>Rs 570</b></td><td style={td}><span style={badge}>24h</span></td></tr>
            <tr><td style={td}>TCS</td><td style={td}>Rs 650</td><td style={td}>2-3 Din</td></tr>
            <tr><td style={td}>【entity-DHL¦canonical_name=DHL】</td><td style={td}>Rs 1200</td><td style={td}>1-2 Din</td></tr>
          </tbody>
        </table>
      </div>

      <div style={{ background: '#fff', padding: 22, borderRadius: 16, marginTop: 20, border: '1px solid #E2E8F0' }}>
        <h3>Why SwiftX?</h3>
        <p style={{ color: '#475569', marginTop: 6 }}>TCS slow hai, 【entity-DHL¦canonical_name=DHL】 mehenga hai. SwiftX Pakistan ke liye bana hai: Live Price, 【entity-JazzCash¦canonical_name=JazzCash】 / COD, WhatsApp Tracking.</p>
      </div>
    </div>
  )
}
const card = { background: '#fff', padding: 20, borderRadius: 16, border: '1px solid #E2E8F0' }
const icon = { fontSize: 26, marginBottom: 10 }
const muted = { color: '#64748B', fontSize: 14 }
const th = { padding: '12px 16px', textAlign: 'left', fontSize: 13, color: '#475569' }
const td = { padding: '14px 16px', borderTop: '1px solid #F1F5F9', fontSize: 14 }
const badge = { background: '#DCFCE7', color: '#166534', padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }
