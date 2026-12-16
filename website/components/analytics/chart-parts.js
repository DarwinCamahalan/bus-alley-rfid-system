export const COLORS = {
  'Rural Transit': '#ee0000',
  'Super Five': '#1b1b1b',
}

export const axisProps = {
  tick: { fill: '#565656', fontSize: 12 },
  tickLine: false,
  axisLine: { stroke: '#cfd6da' },
}

export const gridProps = { stroke: '#e3e8eb', vertical: false }

export function ChartTooltip({ active, payload, label, valueFormatter = (v) => v, labelFormatter }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-black px-3 py-2 text-xs text-white shadow-panel">
      <p className="mb-1 font-semibold">{labelFormatter ? labelFormatter(label) : label}</p>
      {payload.map((p) => (
        <p key={p.dataKey || p.name} className="flex items-center gap-2">
          <span className="size-2 border border-white/60" style={{ background: p.color || p.payload?.fill }} />
          {p.name}
          <span className="tabular ml-auto pl-4 font-semibold">{valueFormatter(p.value)}</span>
        </p>
      ))}
    </div>
  )
}

export function Legend({ items }) {
  return (
    <ul className="flex flex-wrap items-center gap-4 text-xs">
      {items.map((name) => (
        <li key={name} className="flex items-center gap-1.5">
          <span className="size-2.5" style={{ background: COLORS[name] }} aria-hidden />
          {name}
        </li>
      ))}
    </ul>
  )
}

/** Plain heading above a chart (no card chrome) */
export function ChartHeading({ title, note, legend, as: Tag = 'h3' }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
      <div>
        <Tag className="text-sm font-semibold">{title}</Tag>
        {note && <p className="text-xs text-ink-soft">{note}</p>}
      </div>
      {legend}
    </div>
  )
}

/**
 * The same figures the chart draws, as a real table for screen readers. Recharts
 * puts role="img" on every sector and bar with no name of its own, so the drawing
 * is marked aria-hidden and this stands in for it.
 */
function DataTableFallback({ caption, head, rows }) {
  // The wrapper carries sr-only, not the table: a table laid out at width 1px
  // still grows to its content and pushed the page sideways at 320px. A div with
  // overflow hidden keeps that inside itself.
  return (
    <div className="sr-only">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row[0])}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * A chart with its heading, the drawing (hidden from assistive technology) and
 * the same numbers as a table.
 */
export function ChartFigure({ title, note, legend, data, children, chartClassName = 'mt-3 h-72' }) {
  return (
    <figure>
      <ChartHeading title={title} note={note} legend={legend} />
      <div className={chartClassName} aria-hidden>
        {children}
      </div>
      {data && <DataTableFallback caption={`${title}${note ? `. ${note}` : ''}`} head={data.head} rows={data.rows} />}
    </figure>
  )
}
