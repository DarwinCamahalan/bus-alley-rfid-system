import { useEffect, useState } from 'react'
import { ref, set } from 'firebase/database'
import { toast } from 'sonner'
import { CircleHelp, ScanLine } from 'lucide-react'
import { db } from '@/components/firebaseConfig'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { useRtdbList } from '@/hooks/use-rtdb'
import { useCardScanner } from '@/hooks/use-card-scanner'
import { nowTime, todayUs } from '@/lib/dates'
import { cn } from '@/lib/utils'
import { ScanGraphic } from './scan-graphic'
import { CompanySelect } from './company-select'
import { ErrorNote } from './error-note'
import { validateCard } from './card-validation'

export function AddCardDialog({ open, onOpenChange }) {
  const { data: cards } = useRtdbList('/addedCards')
  const { cardID, scanned, reset } = useCardScanner(open)
  const [plateNumber, setPlateNumber] = useState('')
  const [busCompany, setBusCompany] = useState('-')
  const [error, setError] = useState('')
  const [help, setHelp] = useState(true)

  useEffect(() => {
    if (open) {
      setPlateNumber('')
      setBusCompany('-')
      setError('')
    }
  }, [open])

  const submit = (event) => {
    event.preventDefault()
    const message = validateCard({ cardID, plateNumber, busCompany, cards })
    if (message) return setError(message)
    set(ref(db, `/addedCards/${cardID}`), {
      id: cards.length,
      cardID,
      plateNumber,
      busCompany,
      time: nowTime(),
      date: todayUs(),
    })
    reset()
    onOpenChange(false)
    toast.success('Card Added Successfully', { description: `${plateNumber}, ${busCompany}` })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Add Card" className={help ? 'max-w-2xl' : 'max-w-md'}>
        <div className={cn('grid gap-6', help && 'md:grid-cols-[1fr_14rem]')}>
          <form onSubmit={submit} className="space-y-4" noValidate>
            <ErrorNote>{error}</ErrorNote>
            <Field label="Card ID" htmlFor="add-card-id">
              <div className="flex items-center gap-2">
                <Input
                  id="add-card-id"
                  variant="underline"
                  disabled
                  value={cardID}
                  className={cn('tabular font-semibold tracking-wide', scanned ? 'border-l-2 border-l-success border-b-success bg-success/10 text-success-ink' : 'text-ink-soft')}
                />
                <button type="button" aria-label={help ? 'Hide scan help' : 'Show scan help'} aria-pressed={help} onClick={() => setHelp((h) => !h)} className="p-1.5 text-ink-soft hover:text-primary">
                  <CircleHelp className="size-5" />
                </button>
              </div>
              <p aria-live="polite" className="mt-1 text-xs text-ink-soft">
                {scanned ? 'Card detected.' : 'Waiting for a card tap on the admin reader.'}
              </p>
            </Field>
            <Field label="Bus Company Name" htmlFor="add-company">
              <CompanySelect id="add-company" value={busCompany} onChange={(v) => { setBusCompany(v); setError('') }} />
            </Field>
            <Field label="Plate Number" htmlFor="add-plate">
              <Input id="add-plate" variant="underline" value={plateNumber} onChange={(e) => { setPlateNumber(e.target.value); setError('') }} autoComplete="off" />
            </Field>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit" className="px-8">Add</Button>
            </div>
          </form>

          {help && (
            <aside className="hidden md:block">
              <p className="flex items-center gap-2 bg-black px-3 py-2 text-sm font-semibold text-white">
                <ScanLine className="size-4" aria-hidden /> SCAN CARD
              </p>
              <div className="border border-t-0 border-line bg-white p-3">
                <ScanGraphic className="h-auto w-full text-ink" />
              </div>
            </aside>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
