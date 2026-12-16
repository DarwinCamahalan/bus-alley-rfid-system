import Image from 'next/image'
import cdoLogo from '@/public/cdo-logo.png'
import { COMPANY_BILLING, FEE } from '@/lib/constants'
import { monthLabel, todayUs } from '@/lib/dates'
import { peso } from '@/lib/utils'

/** Receipt-style billing statement, with the original statement copy. Also the only thing that prints. */
export function Statement({ company, month, rows }) {
  const billing = COMPANY_BILLING[company]
  const total = rows.length * FEE

  return (
    <div id="statement-print" className="mx-auto w-full max-w-xl bg-white p-6 shadow-panel sm:p-8">
      <header className="flex items-center gap-3 border-b-2 border-ink pb-4">
        <Image src={cdoLogo} alt="Cagayan de Oro City seal" width={44} height={48} className="h-12 w-auto" />
        <div className="leading-snug">
          <p className="text-[0.95rem] font-semibold">Farmers Market and Transportation Terminal</p>
          <p className="text-sm text-ink-soft">Cagayan de Oro City</p>
        </div>
      </header>

      {/* Decoration, drawn in globals.css; the real heading follows below */}
      <div aria-hidden className="statement-watermark" />

      <div className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
        <div>
          <p>Address: <span className="font-semibold">Zone 2 Bulua</span></p>
          <p>City: <span className="font-semibold">Cagayan de Oro City</span></p>
          <p>Zip Code: <span className="font-semibold">9000</span></p>
        </div>
        <div className="sm:text-right">
          <p>Mobile/Tel No.: <span className="font-semibold">+63123456789</span></p>
          <p>Email: <span className="font-semibold">westbound@gov.com</span></p>
        </div>
      </div>

      <h2 className="mt-6 text-xl font-semibold">Billing Statement</h2>

      <div className="mt-3 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <p className="font-semibold">Bill To:</p>
          <ul className="mt-0.5 leading-relaxed">
            <li>{company === 'all' ? 'All companies' : company}</li>
            {billing && billing.lines.map((l) => <li key={l}>{l}</li>)}
            {billing && <li>{billing.phone}</li>}
          </ul>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>Date: <span className="font-semibold">{todayUs()}</span></p>
          <p>Month of Billing: <span className="font-semibold">{month ? monthLabel(month) : 'All months'}</span></p>
        </div>
      </div>

      <h3 className="mt-6 mb-2 text-base font-semibold">Summary</h3>
      <table className="w-full text-sm">
        <caption className="sr-only">
          Departures billed to {company === 'all' ? 'all companies' : company} for{' '}
          {month ? monthLabel(month) : 'all months'}: {rows.length} {rows.length === 1 ? 'bus' : 'buses'} at {peso(FEE)} each.
        </caption>
        <thead>
          <tr className="border-y border-dashed border-ink text-left">
            <th scope="col" className="py-1.5 pr-2 font-semibold">No.</th>
            <th scope="col" className="py-1.5 pr-2 font-semibold">Date</th>
            <th scope="col" className="hidden py-1.5 pr-2 font-semibold sm:table-cell">Company</th>
            <th scope="col" className="py-1.5 pr-2 font-semibold">Plate Number</th>
            <th scope="col" className="hidden py-1.5 pr-2 font-semibold sm:table-cell">Card ID</th>
            <th scope="col" className="py-1.5 text-right font-semibold">Fee</th>
          </tr>
        </thead>
        <tbody className="tabular">
          {rows.map((b, i) => (
            <tr key={`${b.cardID}-${b.date}-${b.time}-${i}`} className="border-b border-dashed border-line">
              <th scope="row" className="py-1.5 pr-2 font-normal">{i + 1}</th>
              <td className="py-1.5 pr-2">{b.date}</td>
              <td className="hidden py-1.5 pr-2 sm:table-cell">{b.busCompany}</td>
              <td className="py-1.5 pr-2">{b.plateNumber}</td>
              <td className="hidden py-1.5 pr-2 sm:table-cell">{b.cardID}</td>
              <td className="py-1.5 text-right">{peso(b.fee ?? FEE)}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={6} className="py-6 text-center text-ink-soft">No departures for this selection.</td></tr>
          )}
        </tbody>
      </table>

      <div className="mt-3 flex items-baseline justify-between border-t-2 border-ink pt-3">
        <span className="font-semibold">Total Payment:</span>
        <span className="tabular text-2xl font-bold">{peso(total)}</span>
      </div>

      <ul className="mt-6 border-t border-dashed border-ink pt-4 text-sm leading-relaxed">
        <li>Terms Balance Due in 30 days</li>
        <li>Billing Questions?</li>
        <li>Email at us <b>westbound@gov.com</b></li>
        <li>Call us at <b>+63123456789</b></li>
        <li className="mt-2"><b>Thank You!</b></li>
      </ul>
    </div>
  )
}
