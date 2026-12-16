import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { COLORS, ChartFigure, ChartHeading, ChartTooltip, axisProps, gridProps } from '@/components/analytics/chart-parts'

export function ShareDonut({ counts, title }) {
  const total = counts.reduce((s, c) => s + c.value, 0)
  return (
    <figure>
      <ChartHeading title={title} />
      <div className="mt-2 flex items-center gap-5">
        {/* The list beside the donut carries the same numbers */}
        <div className="relative size-36 shrink-0" aria-hidden>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie rootTabIndex={-1} data={counts} dataKey="value" nameKey="name" innerRadius={44} outerRadius={68} stroke="#fff" strokeWidth={2}>
                {counts.map((c) => <Cell key={c.name} fill={total ? COLORS[c.name] : '#e3e8eb'} />)}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="tabular text-xl font-semibold">{total}</span>
            <span className="text-[0.65rem] text-ink-soft">buses</span>
          </div>
        </div>
        <ul className="flex-1 space-y-2 text-sm">
          <li className="sr-only">{total} buses in all</li>
          {counts.map((c) => (
            <li key={c.name} className="flex items-center gap-2">
              <span className="size-2.5" style={{ background: COLORS[c.name] }} aria-hidden />
              <span className="flex-1">{c.name}</span>
              <span className="tabular font-semibold">{c.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}

export function DailyBars({ data, color }) {
  return (
    <ChartFigure
      title="Departures per day"
      note="Selected company and month"
      chartClassName="mt-3 h-40"
      data={{ head: ['Day of the month', 'Departures'], rows: data.map((d) => [d.day, d.trips]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="day" interval={4} {...axisProps} />
          <YAxis allowDecimals={false} {...axisProps} axisLine={false} />
          <Tooltip cursor={{ fill: '#000', opacity: 0.05 }} content={<ChartTooltip labelFormatter={(d) => `Day ${d}`} />} />
          <Bar dataKey="trips" name="Departures" fill={color} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFigure>
  )
}
