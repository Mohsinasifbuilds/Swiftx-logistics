import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Home() {
  const [trackId, setTrackId] = useState('')
  const navigate = useNavigate()
  return (
    <div className="container">
      
      {/* HERO SECTION */}
      <section className="hero">
        <span className="hero-eyebrow">PAKISTAN'S FASTEST DELIVERY</span>
        <h1>Karachi se Khyber tak,<br />24-72 hours delivery</h1>
        <p>Live price, no hidden charges. COD ke saath.</p>
        
        <div className="track-row">
          <input placeholder="Tracking ID - SX-284739" value={trackId} onChange={e => setTrackId(e.target.value)} />
          <button onClick={() => navigate('/track')}>Track</button>
        </div>
        
        <Link to="/signup" className="btn-green" style={{marginTop:16, display:'inline-block', textDecoration:'none'}}>Free Signup - Shipment Book Karo →</Link>
      </section>

      {/* SERVICES */}
      <h2 className="section-title">Services</h2>
      <div className="grid3">
        <div className="card">
          <div className="icon">📦</div>
          <h3>Standard</h3>
          <p className="muted">2-3 Din delivery • COD + Tracking</p>
          <div className="price">Rs 250 se shuru</div>
        </div>
        <div className="card">
          <div className="icon">⚡</div>
          <h3>Express</h3>
          <p className="muted">24 Hours delivery • Priority</p>
          <div className="price">+ Rs 250</div>
        </div>
        <div className="card">
          <div className="icon">🌙</div>
          <h3>Overnight</h3>
          <p className="muted">Same City • Subah book, shaam deliver</p>
          <div className="price">+ Rs 500</div>
        </div>
      </div>

      {/* COMPARISON - YAHAN DHL KO LEOPARD KAR DIYA */}
      <h2 className="section-title">SwiftX vs TCS vs Leopard</h2>
      <p style={{color:'#64748B',marginBottom:12}}>Karachi - Lahore, 1kg parcel</p>
      
      <div className="compare">
        <div className="compare-row best">
          <span><b> SwiftX</b> <span style={{fontSize:12,color:'#059669'}}>• BEST VALUE</span></span>
          <span><b>Rs 570</b></span>
          <span className="pill">24h</span>
        </div>
        <div className="compare-row">
          <span>TCS</span>
          <span>Rs 650</span>
          <span className="pill grey">2-3 Din</span>
        </div>
        <div className="compare-row">
          <span>Leopard</span>
          <span>Rs 1200</span>
          <span className="pill grey">1-2 Din</span>
        </div>
      </div>

      {/* WHY US */}
      <div className="card" style={{marginTop:20}}>
        <h3>Why SwiftX?</h3>
        <p className="muted" style={{marginTop:6}}>
          TCS slow hai, Leopard mehenga hai. SwiftX Pakistan ke liye bana hai: Live Price, No Hidden Charges.
        </p>
      </div>
    </div>
  )
}
