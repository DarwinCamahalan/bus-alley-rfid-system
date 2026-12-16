import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs) => twMerge(clsx(inputs))

export const peso = (n) => `₱${Number(n || 0).toLocaleString('en-US')}`
