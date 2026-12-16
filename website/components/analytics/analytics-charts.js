import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { COMPANIES } from '@/lib/constants'
import { peso } from '@/lib/utils'
import { COLORS, ChartFigure, ChartHeading, ChartTooltip, Legend, axisProps, gridProps } from './chart-parts'

const cursor = { fill: '#000', opacity: 0.05 }

export function DeparturesByMonth({ series, year }) {
  return (
    <ChartFigure
      title="Departed buses per month"
      note={year}
      legend={<Legend items={COMPANIES} />}
      data={{ head: ['Month', ...COMPANIES, 'Total'], rows: series.map((r) => [r.month, r['Rural Transit'], r['Super Five'], r.total]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={series} barGap={2} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis allowDecimals={false} {...axisProps} axisLine={false} />
          <Tooltip cursor={cursor} content={<ChartTooltip />} />
          {COMPANIES.map((name) => (
            <Bar key={name} dataKey={name} name={name} fill={COLORS[name]} maxBarSize={20} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartFigure>
  )
}

export function RevenueTrend({ series, year }) {
  return (
    <ChartFigure
      title="Revenue per month"
      note={year}
      legend={<Legend items={COMPANIES} />}
      data={{
        head: ['Month', ...COMPANIES, 'Total'],
        rows: series.map((r) => [
          r.month,
          peso(r['Rural Transit revenue']),
          peso(r['Super Five revenue']),
          peso(r['Rural Transit revenue'] + r['Super Five revenue']),
        ]),
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 4, right: 4, left: -6, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis tickFormatter={(v) => `₱${v}`} {...axisProps} axisLine={false} />
          <Tooltip content={<ChartTooltip valueFormatter={peso} />} />
          {COMPANIES.map((name) => (
            <Area key={name} type="linear" dataKey={`${name} revenue`} name={name} stroke={COLORS[name]} strokeWidth={2} fill={COLORS[name]} fillOpacity={0.14} stackId="1" />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </ChartFigure>
  )
}

export function CompanyShare({ counts }) {
  const total = counts.reduce((s, c) => s + c.value, 0)
  return (
    <figure>
      <ChartHeading title="Share by company" note="All departures in the year" />
      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
        {/* The donut is the picture; the list beside it carries the same figures,
            so the drawing itself is hidden from assistive technology. */}
        <div className="relative size-52 shrink-0" aria-hidden>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie rootTabIndex={-1} data={counts} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={0} stroke="#fff" strokeWidth={2}>
                {counts.map((c) => (
                  <Cell key={c.name} fill={COLORS[c.name]} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="tabular text-2xl font-semibold">{total}</span>
            <span className="text-xs text-ink-soft">buses</span>
          </div>
        </div>
        <ul className="w-full space-y-2.5">
          <li className="sr-only">{total} departures in all</li>
          {counts.map((c) => (
            <li key={c.name} className="flex items-center gap-3 border-b border-line pb-2 text-sm last:border-0">
              <span className="size-2.5" style={{ background: COLORS[c.name] }} aria-hidden />
              <span className="flex-1">{c.name}</span>
              <span className="tabular font-semibold">{c.value}</span>
              <span className="tabular w-12 text-right text-xs text-ink-soft">{total ? Math.round((c.value / total) * 100) : 0}%</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}

export function TopPlates({ plates, year }) {
  return (
    <ChartFigure
      title="Busiest buses"
      note={`Departures by plate number, ${year}`}
      chartClassName="mt-3 h-60"
      data={{ head: ['Plate number', 'Company', 'Departures'], rows: plates.map((p) => [p.plate, p.company, p.trips]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={plates} layout="vertical" margin={{ top: 4, right: 12, left: 4, bottom: 0 }}>
          <CartesianGrid {...gridProps} horizontal={false} vertical />
          <XAxis type="number" allowDecimals={false} {...axisProps} />
          <YAxis type="category" dataKey="plate" width={84} {...axisProps} axisLine={false} />
          <Tooltip cursor={cursor} content={<ChartTooltip />} />
          <Bar dataKey="trips" name="Departures" maxBarSize={14}>
            {plates.map((p) => (
              <Cell key={p.plate} fill={COLORS[p.company]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartFigure>
  )
}
