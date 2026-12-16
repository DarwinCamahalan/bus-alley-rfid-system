import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { Panel } from '@/components/ui/panel'
import { StatStrip, EmptyState } from '@/components/ui/stat-strip'
import { Button } from '@/components/ui/button'
import { Input, Select } from '@/components/ui/field'
import { SearchInput } from '@/components/ui/search-input'
import { DataTable } from '@/components/ui/data-table'
import { CompanyBadge } from '@/components/ui/badge'
import { useRtdbList } from '@/hooks/use-rtdb'
import { COMPANIES } from '@/lib/constants'
import { isoToUs, recordTime, timeToMinutes } from '@/lib/dates'
import { peso } from '@/lib/utils'
import { downloadCsv } from './export-csv'

const SEARCH_KEYS = ['cardID', 'busCompany', 'plateNumber', 'date', 'time']

export default function DeparturesView() {
  const { data: departed, loading } = useRtdbList('/departed')
  const [search, setSearch] = useState('')
  const [dateIso, setDateIso] = useState('')
  const [company, setCompany] = useState('all')

  const rows = useMemo(() => {
    const us = isoToUs(dateIso)
    const term = search.trim().toLowerCase()
    return departed.filter(
      (b) =>
        (company === 'all' || b.busCompany === company) &&
        (!us || b.date === us) &&
        (!term || SEARCH_KEYS.some((k) => String(b[k] ?? '').toLowerCase().includes(term)))
    )
  }, [departed, company, dateIso, search])

  const columns = useMemo(
    () => [
      { id: 'no', header: 'No.', enableSorting: false, cell: ({ position }) => <span className="tabular">{position}</span> },
      { id: 'date', header: 'Departure Date', accessorFn: recordTime, cell: ({ row }) => <span className="tabular">{row.original.date}</span> },
      { id: 'time', header: 'Departure Time', accessorFn: (b) => timeToMinutes(b.time), cell: ({ row }) => <span className="tabular">{row.original.time}</span> },
      { id: 'busCompany', header: 'Company Name', accessorKey: 'busCompany', cell: ({ row }) => <CompanyBadge name={row.original.busCompany} /> },
      { id: 'plateNumber', header: 'Plate Number', accessorKey: 'plateNumber', cell: ({ row }) => <span className="font-semibold">{row.original.plateNumber}</span> },
      { id: 'cardID', header: 'Card ID', accessorKey: 'cardID', cell: ({ row }) => <span className="tabular">{row.original.cardID}</span> },
      { id: 'fee', header: 'Fee', accessorKey: 'fee', meta: { align: 'right' }, cell: ({ row }) => <span className="tabular font-semibold">{peso(row.original.fee)}</span> },
    ],
    []
  )

  const revenue = rows.reduce((sum, b) => sum + Number(b.fee || 0), 0)
  const days = new Set(rows.map((b) => b.date)).size
  const hasFilter = Boolean(search || dateIso || company !== 'all')

  return (
    <>
      <StatStrip
        items={[
          { label: hasFilter ? 'Matching departures' : 'Departures', value: rows.length.toLocaleString() },
          { label: 'Fees collected', value: peso(revenue), accent: 'var(--success)' },
          { label: 'Days with departures', value: days },
        ]}
      />
      <Panel
        title="Departed Buses"
        actions={
          <>
            <Select aria-label="Filter by company" value={company} onChange={(e) => setCompany(e.target.value)} className="w-40">
              <option value="all">All companies</option>
              {COMPANIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
            <Input type="date" aria-label="Filter by departure date" value={dateIso} onChange={(e) => setDateIso(e.target.value)} className="w-40" />
            <SearchInput value={search} onChange={setSearch} placeholder="Search" className="w-44" />
            {hasFilter && (
              <Button variant="on-dark" size="sm" onClick={() => { setSearch(''); setDateIso(''); setCompany('all') }}>
                Clear
              </Button>
            )}
            <Button variant="on-dark" size="sm" disabled={rows.length === 0} onClick={() => downloadCsv(rows)}>
              <Download /> CSV
            </Button>
          </>
        }
      >
        <DataTable
          columns={columns}
          data={rows}
          caption="Buses that departed the terminal, with the date and time, company, plate number, card ID and the fee charged"
          initialSorting={[{ id: 'date', desc: true }]}
          empty={<EmptyState title={loading ? 'Loading departures' : 'No departures found'} text="Adjust the search or date filter." />}
        />
      </Panel>
    </>
  )
}
