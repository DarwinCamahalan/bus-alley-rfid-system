import { useMemo } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { EmptyState } from '@/components/ui/stat-strip'
import { Badge, CompanyBadge } from '@/components/ui/badge'
import { parseUsDate, timeToMinutes } from '@/lib/dates'

const SEARCH_KEYS = ['cardID', 'busCompany', 'plateNumber', 'date', 'time']

export function CardsTable({ cards, tripsByCard, search, onOpen }) {
  const columns = useMemo(
    () => [
      { id: 'no', header: 'No.', enableSorting: false, cell: ({ position }) => <span className="tabular text-ink-soft">{position}</span> },
      { id: 'date', header: 'Date Created', accessorFn: (c) => parseUsDate(c.date).getTime(), cell: ({ row }) => <span className="tabular">{row.original.date}</span> },
      { id: 'time', header: 'Time Created', accessorFn: (c) => timeToMinutes(c.time), cell: ({ row }) => <span className="tabular">{row.original.time}</span> },
      { id: 'busCompany', header: 'Company Name', accessorKey: 'busCompany', cell: ({ row }) => <CompanyBadge name={row.original.busCompany} /> },
      { id: 'plateNumber', header: 'Plate Number', accessorKey: 'plateNumber', cell: ({ row }) => <span className="font-medium">{row.original.plateNumber}</span> },
      { id: 'cardID', header: 'Card ID', accessorKey: 'cardID', cell: ({ row }) => <span className="tabular">{row.original.cardID}</span> },
      {
        id: 'status',
        header: 'Status',
        accessorFn: (c) => tripsByCard[c.cardID] || 0,
        cell: ({ getValue }) =>
          getValue() > 0 ? <Badge tone="success" dot>Active</Badge> : <Badge dot>Registered</Badge>,
      },
    ],
    [tripsByCard]
  )

  return (
    <DataTable
      columns={columns}
      data={cards}
      caption="Authenticated RFID cards, with the date and time each was registered, its company, plate number, card ID and whether it has departed"
      search={search}
      searchKeys={SEARCH_KEYS}
      initialSorting={[{ id: 'date', desc: true }]}
      onRowClick={onOpen}
      empty={<EmptyState title="No cards match" text="Try a different search or clear the date filter." />}
    />
  )
}
