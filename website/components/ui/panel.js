import { cn } from '@/lib/utils'

/**
 * White panel with the near-black title bar the original used for every
 * section. Controls go in `actions`, on the right of the bar.
 */
export function Panel({ title, actions, children, className, bodyClassName }) {
  return (
    <section className={cn('bg-white shadow-panel', className)}>
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-rail px-4 py-2.5 text-white">
        <h2 className="text-[0.95rem] font-semibold tracking-wide">{title}</h2>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </header>
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
