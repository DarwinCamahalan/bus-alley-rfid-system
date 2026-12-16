import { useEffect, useState } from 'react'
import { ref, update, remove } from 'firebase/database'
import { toast } from 'sonner'
import { db } from '@/components/firebaseConfig'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { CompanySelect } from './company-select'
import { ErrorNote } from './error-note'
import { validateCard } from './card-validation'

export function ManageCardDialog({ card, cards, onClose }) {
  const [plateNumber, setPlateNumber] = useState('')
  const [busCompany, setBusCompany] = useState('-')
  const [error, setError] = useState('')
  const [confirmRemove, setConfirmRemove] = useState(false)

  useEffect(() => {
    if (card) {
      setPlateNumber(card.plateNumber)
      setBusCompany(card.busCompany)
      setError('')
      setConfirmRemove(false)
    }
  }, [card])

  const save = (event) => {
    event.preventDefault()
    const message = validateCard({ cardID: card.cardID, plateNumber, busCompany, cards, editing: true })
    if (message) return setError(message)
    update(ref(db, `/addedCards/${card.cardID}`), { plateNumber, busCompany })
    toast.success('Updated Successfully')
    onClose()
  }

  const removeCard = () => {
    remove(ref(db, `/addedCards/${card.cardID}`))
    toast.success('Removed Successfully')
    onClose()
  }

  return (
    <Dialog open={Boolean(card)} onOpenChange={(open) => !open && onClose()}>
      {card && (
        <DialogContent title={confirmRemove ? 'Remove Card' : 'Manage Card'}>
          {confirmRemove ? (
            <div>
              <p className="text-sm">Are you sure?</p>
              <p className="mt-1 text-sm text-ink-soft">
                Card <span className="tabular font-semibold text-ink">{card.cardID}</span> will no longer be authenticated at the gate.
              </p>
              <div className="mt-6 flex justify-end text-sm font-semibold">
                <button type="button" onClick={() => setConfirmRemove(false)} className="px-5 py-2 hover:bg-danger hover:text-white">No</button>
                <button type="button" onClick={removeCard} className="px-5 py-2 hover:bg-primary hover:text-white">Yes</button>
              </div>
            </div>
          ) : (
            <form onSubmit={save} className="space-y-4" noValidate>
              <ErrorNote>{error}</ErrorNote>
              <Field label="Card ID" htmlFor="manage-id">
                <Input id="manage-id" variant="underline" value={card.cardID} disabled className="tabular font-semibold" />
              </Field>
              <Field label="Bus Company Name" htmlFor="manage-company">
                <CompanySelect id="manage-company" value={busCompany} onChange={(v) => { setBusCompany(v); setError('') }} />
              </Field>
              <Field label="Plate Number" htmlFor="manage-plate">
                <Input id="manage-plate" variant="underline" value={plateNumber} onChange={(e) => { setPlateNumber(e.target.value); setError('') }} autoComplete="off" />
              </Field>
              <div className="flex items-center justify-between pt-2">
                <Button variant="danger-outline" onClick={() => setConfirmRemove(true)}>Remove</Button>
                <Button type="submit" className="px-8">Update</Button>
              </div>
            </form>
          )}
        </DialogContent>
      )}
    </Dialog>
  )
}
