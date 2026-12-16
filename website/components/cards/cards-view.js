import { useMemo, useState } from 'react'
import { LayoutGrid, Rows3 } from 'lucide-react'
import { Panel } from '@/components/ui/panel'
import { StatStrip, EmptyState } from '@/components/ui/stat-strip'
import { Button } from '@/components/ui/button'
import { Input, Select } from '@/components/ui/field'
import { SearchInput } from '@/components/ui/search-input'
import { useShell } from '@/components/layout/shell-context'
import { useRtdbList } from '@/hooks/use-rtdb'
import { COMPANIES } from '@/lib/constants'
import { isoToUs } from '@/lib/dates'
import { cn } from '@/lib/utils'
import { CardFace } from './card-face'
import { CardsTable } from './cards-table'
import { ManageCardDialog } from './manage-card-dialog'

const matches = (card, term) =>
  ['cardID', 'busCompany', 'plateNumber', 'date', 'time'].some((k) => String(card[k] ?? '').toLowerCase().includes(term))

export default function CardsView() {
  const { openAddCard } = useShell()
  const { data: cards, loading } = useRtdbList('/addedCards')
  const { data: departed } = useRtdbList('/departed')
  const [search, setSearch] = useState('')
  const [dateIso, setDateIso] = useState('')
  const [company, setCompany] = useState('all')
  const [layout, setLayout] = useState('grid')
  const [selected, setSelected] = useState(null)
  const [visible, setVisible] = useState(24)

  const tripsByCard = useMemo(() => {
    const map = {}
    departed.forEach((b) => (map[b.cardID] = (map[b.cardID] || 0) + 1))
    return map
  }, [departed])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    const us = isoToUs(dateIso)
    return cards.filter((c) => (company === 'all' || c.busCompany === company) && (!us || c.date === us) && (!term || matches(c, term)))
  }, [cards, search, dateIso, company])

  const count = (name) => cards.filter((c) => c.busCompany === name).length
  const hasFilter = Boolean(search || dateIso || company !== 'all')

  const toggle = (
    <div className="flex border border-white/40" role="group" aria-label="View">
      {[
        ['grid', LayoutGrid, 'Card view'],
        ['table', Rows3, 'Table view'],
      ].map(([key, Icon, label]) => (
        <button
          key={key}
          type="button"
          aria-pressed={layout === key}
          aria-label={label}
          title={label}
          onClick={() => setLayout(key)}
          className={cn('p-2', layout === key ? 'bg-white text-black' : 'text-white hover:bg-white/10')}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  )

  return (
    <>
      <StatStrip
        items={[
          { label: 'Authenticated cards', value: cards.length },
          { label: 'Active at the gate', value: Object.keys(tripsByCard).filter((id) => cards.some((c) => c.cardID === id)).length, hint: 'With at least one departure' },
          { label: 'Rural Transit', value: count('Rural Transit'), accent: 'var(--rural)' },
          { label: 'Super Five', value: count('Super Five') },
        ]}
      />

      <Panel
        title="Authenticated Cards"
        actions={
          <>
            {toggle}
            <Select aria-label="Filter by company" value={company} onChange={(e) => setCompany(e.target.value)} className="w-40">
              <option value="all">All companies</option>
              {COMPANIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
            <Input type="date" aria-label="Filter by date created" value={dateIso} onChange={(e) => setDateIso(e.target.value)} className="w-40" />
            <SearchInput value={search} onChange={setSearch} placeholder="Search" className="w-44" />
            {hasFilter && (
              <Button variant="on-dark" size="sm" onClick={() => { setSearch(''); setDateIso(''); setCompany('all') }}>
                Clear
              </Button>
            )}
          </>
        }
      >
        {layout === 'grid' ? (
          filtered.length === 0 ? (
            <EmptyState
              title={loading ? 'Loading cards' : hasFilter ? 'No cards match' : 'No cards yet'}
              text={hasFilter ? 'Try a different search or clear the filters.' : 'Add a card by tapping it on the admin reader.'}
              action={!hasFilter && !loading && <Button onClick={openAddCard}>Add Card</Button>}
            />
          ) : (
            <div className="p-5">
              <div className="grid grid-cols-[repeat(auto-fill,minmax(13.5rem,1fr))] gap-5">
                {filtered.slice(0, visible).map((card, i) => (
                  <CardFace key={card.cardID} card={card} number={i + 1} trips={tripsByCard[card.cardID] || 0} onOpen={setSelected} />
                ))}
              </div>
              {filtered.length > visible && (
                <div className="mt-6">
                  <Button variant="secondary" onClick={() => setVisible((v) => v + 24)}>
                    Show more ({filtered.length - visible} left)
                  </Button>
                </div>
              )}
            </div>
          )
        ) : (
          <CardsTable cards={filtered} tripsByCard={tripsByCard} search="" onOpen={setSelected} />
        )}
      </Panel>

      <ManageCardDialog card={selected} cards={cards} onClose={() => setSelected(null)} />
    </>
  )
}
