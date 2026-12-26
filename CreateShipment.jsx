import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { CITIES, calculatePrice, generateTrackingId } from '../utils/pricing'

export default function CreateShipment() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ receiver: '', phone: '', from: 'Karachi', to: 'Lahore', weight: 1, service: 'Standard' })
  const priceInfo = calculatePrice(form.from, form.to, form.weight, form.service)

  function submit(e) {
    e.preventDefault()
    let id = generateTrackingId()
    dispatch({
      type: 'ADD_SHIPMENT',
      payload: { id, sender: state.user.name, email: state.user.email, ...form, price: priceInfo.total, status: 'Booked', date: new Date().toISOString().split('T')[0] }
    })
    alert(`Shipment Booked! Tracking ID: ${id} - Price: Rs ${priceInfo.total}`)
    navigate('/dashboard')
  }

  return (
    <div style={{ maxWidth: 600, margin: '30px auto', padding: 20, background: '#fff', borderRadius: 8 }}>
      <h2>New Shipment Book Karo</h2>
      <form onSubmit={submit}>
        <input style={i} placeholder="Receiver Ka Naam *" value={form.receiver} onChange={e => setForm({ ...form, receiver: e.target.value })} required />
        <input style={i} placeholder="Receiver Phone *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
        <div style={{ display: 'flex', gap: 10 }}>
          <select style={i} value={form.from} onChange={e => setForm({ ...form, from: e.target.value })}>{CITIES.map(c => <option key={c}>{c}</option>)}</select>
          <select style={i} value={form.to} onChange={e => setForm({ ...form, to: e.target.value })}>{CITIES.map(c => <option key={c}>{c}</option>)}</select>
        </div>
        <label>Weight: {form.weight} kg</label>
        <input style={i} type="range" min="0.5" max="20" step="0.5" value={form.weight} onChange={e => setForm({ ...form, weight: Number(e.target.value) })} />
        <select style={i} value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}><option>Standard</option><option>Express</option><option>Overnight</option></select>
        <div style={{ background: '#ECFDF5', padding: 14, borderRadius: 6, marginBottom: 12 }}>
          <b>Price Breakdown (Live):</b><br />
          Base: Rs 250 + Weight: Rs {priceInfo.weightCharge} + Distance ({priceInfo.distance} km): Rs {Math.round(priceInfo.distanceCharge)}<br />
          <h3 style={{ marginTop: 6 }}>Total: Rs {priceInfo.total}</h3>
        </div>
        <button style={b}>Book Shipment →</button>
      </form>
    </div>
  )
}
const i = { width: '100%', padding: 12, marginBottom: 10, border: '1px solid #ddd', borderRadius: 6 }
const b = { width: '100%', padding: 13, background: '#059669', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 'bold' }
