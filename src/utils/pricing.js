export const DISTANCES = {
  'Karachi-Lahore': 1200, 'Karachi-Islamabad': 1400, 'Karachi-Hyderabad': 160,
  'Karachi-Rawalpindi': 1400, 'Karachi-Multan': 850, 'Karachi-Peshawar': 1500,
  'Lahore-Karachi': 1200, 'Lahore-Islamabad': 350, 'Lahore-Peshawar': 450,
  'Islamabad-Lahore': 350, 'Islamabad-Karachi': 1400, 'Islamabad-Peshawar': 180,
  'Karachi-Quetta': 700, 'Lahore-Multan': 330, 'Karachi-Faisalabad': 1100
}

export function calculatePrice(from, to, weight, service) {
  let base = 250
  let distance = DISTANCES[`${from}-${to}`] || 500
  let weightCharge = weight * 80
  let distanceCharge = distance * 0.20
  let serviceCharge = service === 'Overnight' ? 500 : service === 'Express' ? 250 : 0
  let total = Math.round(base + weightCharge + distanceCharge + serviceCharge)
  return { total, distance, weightCharge, distanceCharge }
}

export function generateTrackingId() {
  return 'SX-' + Math.floor(100000 + Math.random() * 900000)
}

export const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Hyderabad', 'Multan', 'Peshawar', 'Quetta', 'Faisalabad']
