import { cn } from '@/lib/utils'

// Text inks are the darker step of each hue so the label still clears 4.5:1 on a
// striped table row (#f0f0f0), not only on white.
const tones = {
  neutral: 'border-line text-ink-soft',
  success: 'border-success/60 text-success-ink',
  rural: 'border-rural/60 text-[#b80000]',
  superfive: 'border-ink/60 text-ink',
}

/** Small outlined status label */
export function Badge({ className, tone = 'neutral', dot, children, ...props }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-[3px] border px-1.5 py-px text-xs font-semibold whitespace-nowrap', tones[tone], className)}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

export const companyTone = (name) => (name === 'Rural Transit' ? 'rural' : 'superfive')

export function CompanyBadge({ name }) {
  return <Badge tone={companyTone(name)}>{name}</Badge>
}
