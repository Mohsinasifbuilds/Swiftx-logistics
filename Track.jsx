import { useState } from 'react'
import { useApp } from '../context/AppContext'

const STEPS = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered']

export default function Track() {
  const { state } = useApp()
  const [id, setId] = useState('')
  const [found, setFound] = useState(null)
  const [searched, setSearched] = useState(false)

  function search() {
    let s = state.shipments.find(x => x.id.toLowerCase() === id.trim().toLowerCase())
    setFound(s || null); setSearched(true)
  }
  let currentIndex = found ? STEPS.indexOf(found.status) : -1

  return (
    <div style={{ maxWidth: 600, margin: '30px auto', padding: 20 }}>
      <h1>Parcel Track Karo</h1>
      <p style={{ color: '#666' }}>Try karo: SX-284739</p>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <input style={{ flex: 1, padding: 12, border: '1px solid #ddd', borderRadius: 6 }} placeholder="Tracking ID likho, jaise SX-284739" value={id} onChange={e => setId(e.target.value)} />
        <button onClick={search} style={{ padding: '12px 20px', background: '#059669', color: '#fff', border: 'none', borderRadius: 6 }}>Track</button>
      </div>
      {searched && !found && <p style={{ color: 'red', marginTop: 14 }}>Tracking ID nahi mili. Check karke dobara likho.</p>}
      {found && (
        <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginTop: 18 }}>
          <h3>{found.id} - {found.status}</h3>
          <p>{found.from} → {found.to} | {found.weight} kg | Rs {found.price}</p>
          <div style={{ marginTop: 16 }}>
            {STEPS.map((step, i) => (
              <div key={step} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: i <= currentIndex ? '#059669' : '#E5E7EB', color: '#fff', textAlign: 'center', fontSize: 12 }}>{i <= currentIndex ? '✓' : ''}</div>
                <div><b style={{ color: i <= currentIndex ? '#000' : '#999' }}>{step}</b><br /><small style={{ color: '#888' }}>{i <= currentIndex ? 'Ho gaya' : 'Pending'}</small></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
