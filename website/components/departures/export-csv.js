const HEADERS = ['Date', 'Time', 'Company', 'Plate Number', 'Card ID', 'Fee']

const escape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`

export function downloadCsv(rows) {
  const lines = [HEADERS.map(escape).join(',')].concat(
    rows.map((b) => [b.date, b.time, b.busCompany, b.plateNumber, b.cardID, b.fee].map(escape).join(','))
  )
  const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'departed-buses.csv'
  a.click()
  URL.revokeObjectURL(url)
}
