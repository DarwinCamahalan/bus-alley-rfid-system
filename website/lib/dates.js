export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 'MM/DD/YYYY' (as stored by the gate) -> Date at local midnight */
export function parseUsDate(value) {
  const [m, d, y] = String(value).split('/').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

/** '8:47:33 AM' or '16:44:24' -> minutes after midnight */
export function timeToMinutes(value = '') {
  const match = String(value).trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i)
  if (!match) return 0
  let h = Number(match[1])
  const mer = match[3]?.toUpperCase()
  if (mer === 'PM' && h < 12) h += 12
  if (mer === 'AM' && h === 12) h = 0
  return h * 60 + Number(match[2])
}

/** Sortable timestamp for a gate record */
export const recordTime = (r) => parseUsDate(r.date).getTime() + timeToMinutes(r.time) * 60000

/** 'YYYY-MM-DD' (input[type=date]) -> 'MM/DD/YYYY' */
export function isoToUs(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${m}/${d}/${y}`
}

export const monthKey = (dateStr) => {
  const d = parseUsDate(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function monthLabel(key) {
  if (!key) return ''
  const [y, m] = key.split('-')
  return new Date(Number(y), Number(m) - 1).toLocaleString('en-US', { month: 'long', year: 'numeric' })
}

export const todayUs = () =>
  new Date().toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' })

export const nowTime = () => new Date().toLocaleTimeString('en-US')
