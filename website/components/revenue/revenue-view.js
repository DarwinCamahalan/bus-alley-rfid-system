import { useMemo, useState } from 'react'
import { Printer } from 'lucide-react'
import { Panel } from '@/components/ui/panel'
import { Button } from '@/components/ui/button'
import { Field, Input, Select } from '@/components/ui/field'
import { useRtdbList } from '@/hooks/use-rtdb'
import { COMPANIES, FEE } from '@/lib/constants'
import { monthLabel, recordTime } from '@/lib/dates'
import { companyCounts, dailySeries, filterDepartures } from '@/lib/stats'
import { peso } from '@/lib/utils'
import { DailyBars, ShareDonut } from './revenue-charts'
import { Statement } from './statement'

export default function RevenueView() {
  const { data: departed } = useRtdbList('/departed')
  const [company, setCompany] = useState('all')
  const [month, setMonth] = useState('')

  const rows = useMemo(
    () => filterDepartures(departed, company, month).sort((a, b) => recordTime(a) - recordTime(b)),
    [departed, company, month]
  )
  const monthRows = useMemo(() => filterDepartures(departed, 'all', month), [departed, month])
  const daily = useMemo(() => dailySeries(rows, month), [rows, month])

  // Same rule as before: printing needs one company and one month
  const canPrint = company !== 'all' && month !== ''
  const color = company === 'Super Five' ? '#1b1b1b' : company === 'Rural Transit' ? '#ee0000' : '#0067b8'

  return (
    <>
      <Panel title="Compute Revenue" bodyClassName="grid divide-line lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:divide-x">
        <div className="space-y-6 p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Bus Company" htmlFor="company">
              <Select id="company" variant="underline" value={company} onChange={(e) => setCompany(e.target.value)}>
                <option value="all">All</option>
                {COMPANIES.map((c) => <option key={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="Select Month" htmlFor="month">
              <Input id="month" type="month" variant="underline" value={month} onChange={(e) => setMonth(e.target.value)} />
            </Field>
          </div>
          <ShareDonut
            counts={companyCounts(monthRows)}
            title={`Departed Buses by Month of ${month || 'all months'}`}
          />
          {month && <DailyBars data={daily} color={color} />}
        </div>

        <div className="p-5">
          <h3 className="text-center text-sm font-bold tracking-widest">SUMMARY</h3>
          <dl className="mt-4 space-y-4 text-sm">
            <div><dt className="font-semibold">Bus Company:</dt><dd className="uppercase">{company === 'all' ? 'All' : company}</dd></div>
            <div><dt className="font-semibold">Month:</dt><dd className="uppercase">{month ? monthLabel(month) : 'All months'}</dd></div>
            <div><dt className="font-semibold">Number of Bus:</dt><dd className="tabular">{rows.length}</dd></div>
            <div><dt className="font-semibold">Fee:</dt><dd className="tabular">{peso(FEE)}</dd></div>
            <div>
              <dt className="font-semibold">Formula:</dt>
              <dd className="mt-1 bg-stripe px-3 py-2.5 font-serif text-[0.95rem]">Number of Bus <b>X</b> Fee <b>=</b> Revenue</dd>
            </div>
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-ink pt-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="tabular text-2xl font-bold text-success">{peso(rows.length * FEE)}</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            {!canPrint && <p className="mr-auto text-xs text-ink-soft">Select one company and a month to print.</p>}
            <Button onClick={() => window.print()} disabled={!canPrint}>
              <Printer /> Print
            </Button>
          </div>
        </div>
      </Panel>

      <Panel title="Billing Statement" bodyClassName="bg-stripe p-4 sm:p-6">
        <Statement company={company} month={month} rows={rows} />
      </Panel>
    </>
  )
}
