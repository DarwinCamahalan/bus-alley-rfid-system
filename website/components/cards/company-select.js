import { COMPANIES } from '@/lib/constants'
import { Select } from '@/components/ui/field'

export function CompanySelect({ id, value, onChange }) {
  return (
    <Select id={id} variant="underline" value={value || '-'} onChange={(e) => onChange(e.target.value)}>
      <option value="-">-</option>
      {COMPANIES.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </Select>
  )
}
