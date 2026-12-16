import { Search } from 'lucide-react'
import { Input } from './field'

export function SearchInput({ value, onChange, placeholder = 'Search', className }) {
  return (
    <div className={`relative ${className || ''}`}>
      <Input
        type="search"
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pr-8 [&::-webkit-search-cancel-button]:hidden"
      />
      <Search className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-ink-soft" />
    </div>
  )
}
