import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const variants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[3px] text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white hover:bg-primary-dark',
        secondary: 'border border-ink/70 bg-white text-ink hover:bg-hover',
        ghost: 'text-ink-soft hover:bg-hover hover:text-ink',
        danger: 'bg-danger text-white hover:bg-[#b30000]',
        'danger-outline': 'border border-danger text-danger-ink hover:bg-danger hover:text-white',
        'on-dark': 'border border-white/40 text-white hover:bg-white/10',
      },
      size: { sm: 'h-8 px-3', md: 'h-9 px-4', lg: 'h-11 px-6', icon: 'size-9' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
)

export function Button({ className, variant, size, type = 'button', ...props }) {
  return <button type={type} className={cn(variants({ variant, size }), className)} {...props} />
}
