import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Bordered control for toolbars (as in the original header bars) */
// Placeholders use the full --ink-soft (7.3:1 on white). The faded 70-80% steps
// the first pass used measured 3.5:1 and 4.6:1, and on sign in the placeholder is
// the only visible label.
const boxed =
  'h-9 w-full rounded-[2px] border border-ink bg-white px-2.5 text-sm text-ink placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary disabled:bg-stripe disabled:text-ink-soft'

/** Underlined control for forms (as in the original dialogs) */
const underline =
  'h-10 w-full border-0 border-b border-ink bg-transparent px-1 text-[0.95rem] text-ink placeholder:text-ink-soft focus-visible:border-primary focus-visible:bg-hover focus-visible:outline-none disabled:text-ink-soft'

export function Input({ className, variant = 'boxed', ...props }) {
  return <input className={cn(variant === 'boxed' ? boxed : underline, className)} {...props} />
}

export function Select({ className, children, variant = 'boxed', ...props }) {
  return (
    <div className="relative">
      <select className={cn(variant === 'boxed' ? boxed : underline, 'appearance-none pr-8', className)} {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2 text-ink-soft" />
    </div>
  )
}

export function Label({ className, ...props }) {
  return <label className={cn('block text-sm font-semibold text-ink', className)} {...props} />
}

export function Field({ label, htmlFor, children, className }) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  )
}
