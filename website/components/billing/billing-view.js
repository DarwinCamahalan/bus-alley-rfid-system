import { useEffect, useMemo, useState } from 'react'
import { FileText } from 'lucide-react'
import { Panel } from '@/components/ui/panel'
import { Input, Select } from '@/components/ui/field'
import { SearchInput } from '@/components/ui/search-input'
import { EmptyState } from '@/components/ui/stat-strip'
import { COMPANIES } from '@/lib/constants'

/** '/files/Rural Transit Statement - 2023-03.pdf' -> { name, company, period } */
function describe(url) {
  const name = decodeURIComponent(url.split('/').pop())
  const company = COMPANIES.find((c) => name.startsWith(c)) || ''
  const period = (name.match(/(\d{4}-\d{2})/) || [])[1] || ''
  return { url, name, company, period }
}

export default function BillingView() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [search, setSearch] = useState('')
  const [month, setMonth] = useState('')
  const [company, setCompany] = useState('')

  useEffect(() => {
    fetch('/api/files')
      .then((res) => res.json())
      .then((urls) => setFiles(urls.filter(Boolean).map(describe)))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false))
  }, [])

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    return files
      .filter((f) => (!term || f.name.toLowerCase().includes(term)) && (!month || f.period === month) && (!company || f.company === company))
      .sort((a, b) => b.period.localeCompare(a.period) || a.company.localeCompare(b.company))
  }, [files, search, month, company])

  return (
    <Panel
      title="Billing Statements Files"
      actions={
        <>
          <label htmlFor="bill-company" className="text-sm">Sort By</label>
          <Select id="bill-company" value={company} onChange={(e) => setCompany(e.target.value)} className="w-40">
            <option value="">-</option>
            {COMPANIES.map((c) => <option key={c}>{c}</option>)}
          </Select>
          <Input type="month" aria-label="Filter by month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-44" />
          <SearchInput value={search} onChange={setSearch} placeholder="Search" className="w-44" />
        </>
      }
    >
      {visible.length === 0 ? (
        <EmptyState
          title={loading ? 'Loading statements' : failed ? 'Could not load the files' : 'No statements found'}
          text={failed ? 'The file list did not respond. Reload the page to try again.' : 'Adjust the search, company or month.'}
        />
      ) : (
        <ul className="grid gap-x-6 sm:grid-cols-2 xl:grid-cols-3">
          {/* min-w-0 on the item: without it the grid item takes the file name's
              full width and pushes the page sideways on a 320px screen. */}
          {visible.map((f) => (
            <li key={f.url} className="min-w-0 border-b border-line">
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3.5 hover:bg-hover"
              >
                <FileText className="size-7 shrink-0 text-danger" strokeWidth={1.6} />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{f.name}</span>
                  <span className="block text-xs text-ink-soft">PDF, opens in a new tab</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {visible.length > 0 && (
        <p className="tabular px-5 py-3 text-xs text-ink-soft">{visible.length} of {files.length} statements</p>
      )}
    </Panel>
  )
}
