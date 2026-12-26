import { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()
export function useApp() { return useContext(AppContext) }

const initialState = {
  user: JSON.parse(localStorage.getItem('swiftx_user') || 'null'),
  shipments: JSON.parse(localStorage.getItem('swiftx_shipments') || 'null') || [
    { id: 'SX-284739', sender: '【entity-Ahmed Khan¦canonical_name=Ahmed Khan】', email: 'user@swiftx.pk', receiver: '【entity-Fatima Ali¦canonical_name=Fatima Ali】', from: 'Karachi', to: 'Lahore', weight: 2.5, service: 'Express', price: 850, status: 'In Transit', date: '2026-12-22', phone: '03001234567' },
    { id: 'SX-192837', sender: '【entity-Ahmed Khan¦canonical_name=Ahmed Khan】', email: 'user@swiftx.pk', receiver: 'Bilal Ahmed', from: 'Karachi', to: 'Islamabad', weight: 1.2, service: 'Standard', price: 450, status: 'Delivered', date: '2026-12-20', phone: '03009876543' },
    { id: 'SX-918273', sender: 'Sara Malik', email: 'sara@gmail.com', receiver: 'Usman Tariq', from: 'Lahore', to: 'Karachi', weight: 5, service: 'Overnight', price: 1450, status: 'Picked Up', date: '2026-12-23', phone: '03111234567' },
  ]
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN': return { ...state, user: action.payload }
    case 'LOGOUT': return { ...state, user: null }
    case 'ADD_SHIPMENT': return { ...state, shipments: [action.payload, ...state.shipments] }
    case 'UPDATE_STATUS': return { ...state, shipments: state.shipments.map(s => s.id === action.payload.id ? { ...s, status: action.payload.status } : s) }
    case 'DELETE_SHIPMENT': return { ...state, shipments: state.shipments.filter(s => s.id !== action.payload) }
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  useEffect(() => {
    localStorage.setItem('swiftx_shipments', JSON.stringify(state.shipments))
    localStorage.setItem('swiftx_user', JSON.stringify(state.user))
  }, [state.shipments, state.user])
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}
