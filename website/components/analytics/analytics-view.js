import { useMemo, useState } from 'react'
import { Panel } from '@/components/ui/panel'
import { StatStrip } from '@/components/ui/stat-strip'
import { Select } from '@/components/ui/field'
import { useRtdbList } from '@/hooks/use-rtdb'
import { FEE } from '@/lib/constants'
import { parseUsDate } from '@/lib/dates'
import { companyCounts, departureYears, monthlySeries, topPlates } from '@/lib/stats'
import { peso } from '@/lib/utils'
import { CompanyShare, DeparturesByMonth, RevenueTrend, TopPlates } from './analytics-charts'

const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export default function AnalyticsView() {
  const { data: departed } = useRtdbList('/departed')
  const years = useMemo(() => departureYears(departed), [departed])
  const [picked, setPicked] = useState(null)
  const year = picked ?? years[0] ?? new Date().getFullYear()

  const inYear = useMemo(() => departed.filter((b) => parseUsDate(b.date).getFullYear() === year), [departed, year])
  const series = useMemo(() => monthlySeries(departed, year), [departed, year])
  const plates = useMemo(() => topPlates(departed, year), [departed, year])
  const counts = useMemo(() => companyCounts(inYear), [inYear])

  const busiest = series.reduce((best, row, i) => (row.total > (series[best]?.total ?? -1) ? i : best), 0)
  const activeCards = new Set(inYear.map((b) => b.cardID)).size

  return (
    <>
      <StatStrip
        items={[
          { label: `Departed buses, ${year}`, value: inYear.length.toLocaleString() },
          { label: 'Revenue', value: peso(inYear.length * FEE), hint: `${peso(FEE)} per bus`, accent: 'var(--success)' },
          { label: 'Busiest month', value: inYear.length ? FULL_MONTHS[busiest] : 'No data', hint: inYear.length ? `${series[busiest].total} departures` : undefined },
          { label: 'Cards in service', value: activeCards },
        ]}
      />
      <Panel
        title="Data Analytics"
        actions={
          <>
            <label htmlFor="year" className="text-sm">Year</label>
            <Select id="year" value={year} onChange={(e) => setPicked(Number(e.target.value))} className="w-28">
              {(years.length ? years : [year]).map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </Select>
          </>
        }
        bodyClassName="grid gap-x-10 gap-y-10 p-5 xl:grid-cols-2"
      >
        <DeparturesByMonth series={series} year={year} />
        <RevenueTrend series={series} year={year} />
        <CompanyShare counts={counts} />
        <TopPlates plates={plates} year={year} />
      </Panel>
    </>
  )
}
