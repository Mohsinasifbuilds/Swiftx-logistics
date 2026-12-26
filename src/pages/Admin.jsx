import { useApp } from '../context/AppContext'

export default function Admin() {
  const { state, dispatch } = useApp()
  const statuses = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered']
  return (
    <div style={{ maxWidth: 1000, margin: '20px auto', padding: 16 }}>
      <h1>Admin Dispatch Panel</h1>
      <p>Total Shipments: {state.shipments.length} | Total Revenue: Rs {state.shipments.reduce((a, s) => a + s.price, 0)}</p>
      <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
        {state.shipments.map(s => (
          <div key={s.id} style={{ background: '#fff', padding: 14, borderRadius: 8, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div><b>{s.id}</b><br />{s.sender} → {s.receiver}<br />{s.from} → {s.to} | Rs {s.price} | {s.status}</div>
            <div>
              <select value={s.status} onChange={e => dispatch({ type: 'UPDATE_STATUS', payload: { id: s.id, status: e.target.value } })} style={{ padding: 8 }}>
                {statuses.map(st => <option key={st}>{st}</option>)}
              </select>
              <button onClick={() => dispatch({ type: 'DELETE_SHIPMENT', payload: s.id })} style={{ marginLeft: 8, padding: 8, background: '#FEE2E2', border: 'none', borderRadius: 6 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
