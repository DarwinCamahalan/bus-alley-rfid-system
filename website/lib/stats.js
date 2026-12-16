import { COMPANIES, FEE } from './constants'
import { parseUsDate, MONTHS } from './dates'

export const departureYears = (departed) =>
  [...new Set(departed.map((b) => parseUsDate(b.date).getFullYear()))].sort((a, b) => b - a)

/** Departures per month for one year, split by company */
export function monthlySeries(departed, year) {
  const rows = MONTHS.map((month) => ({ month, 'Rural Transit': 0, 'Super Five': 0, total: 0 }))
  departed.forEach((bus) => {
    const d = parseUsDate(bus.date)
    if (d.getFullYear() !== year || !COMPANIES.includes(bus.busCompany)) return
    rows[d.getMonth()][bus.busCompany] += 1
    rows[d.getMonth()].total += 1
  })
  return rows.map((r) => ({
    ...r,
    'Rural Transit revenue': r['Rural Transit'] * FEE,
    'Super Five revenue': r['Super Five'] * FEE,
  }))
}

export function topPlates(departed, year, limit = 6) {
  const counts = new Map()
  departed.forEach((bus) => {
    if (parseUsDate(bus.date).getFullYear() !== year) return
    const key = bus.plateNumber
    const entry = counts.get(key) || { plate: key, company: bus.busCompany, trips: 0 }
    entry.trips += 1
    counts.set(key, entry)
  })
  return [...counts.values()].sort((a, b) => b.trips - a.trips).slice(0, limit)
}

export function companyCounts(departed) {
  return COMPANIES.map((name) => ({
    name,
    value: departed.filter((b) => b.busCompany === name).length,
  }))
}

/** Departures that match a company ('all' or a name) and a 'YYYY-MM' month ('' = any) */
export function filterDepartures(departed, company, month) {
  return departed.filter((bus) => {
    if (company !== 'all' && bus.busCompany !== company) return false
    if (!month) return true
    const [y, m] = month.split('-').map(Number)
    const d = parseUsDate(bus.date)
    return d.getFullYear() === y && d.getMonth() === m - 1
  })
}

export function dailySeries(rows, month) {
  if (!month) return []
  const [y, m] = month.split('-').map(Number)
  const days = new Date(y, m, 0).getDate()
  const out = Array.from({ length: days }, (_, i) => ({ day: i + 1, trips: 0 }))
  rows.forEach((bus) => {
    const d = parseUsDate(bus.date)
    if (d.getFullYear() === y && d.getMonth() === m - 1) out[d.getDate() - 1].trips += 1
  })
  return out
}
