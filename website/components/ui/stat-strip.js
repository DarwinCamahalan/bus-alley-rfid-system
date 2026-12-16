import { cn } from '@/lib/utils'

/** Plain row of figures divided by hairlines. No icons. */
export function StatStrip({ items, className }) {
  return (
    <dl className={cn('grid grid-cols-2 divide-line bg-white shadow-panel sm:flex sm:divide-x', className)}>
      {items.map(({ label, value, hint, accent }) => (
        // Only dt and dd may sit in the div: the hint used to be a sibling <p>,
        // which made the whole list invalid.
        <div key={label} className="flex-1 border-b border-line px-5 py-3.5 last:border-b-0 sm:border-b-0">
          <dt className="text-xs font-semibold text-ink-soft">{label}</dt>
          <dd className="mt-0.5">
            <span className="tabular block text-2xl font-semibold" style={accent ? { color: accent } : undefined}>
              {value}
            </span>
            {hint && <span className="block text-xs text-ink-soft">{hint}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="px-6 py-14 text-center">
      <p className="text-sm font-semibold">{title}</p>
      {text && <p className="mx-auto mt-1 max-w-sm text-sm text-ink-soft">{text}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  )
}
