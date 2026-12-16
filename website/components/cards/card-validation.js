import { NO_CARD } from '@/lib/constants'

const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase()

/**
 * Returns an error message or '' for a card being added (cardID given) or
 * edited (`editing` true, the card's own plate is allowed to stay).
 */
export function validateCard({ cardID, plateNumber, busCompany, cards, editing = false }) {
  if (!plateNumber.trim() || !busCompany || busCompany === '-') return 'Enter Bus Company or Plate Number.'
  if (!editing && cardID === NO_CARD) return 'Scan RFID Card.'
  if (!editing && cards.some((c) => c.cardID === cardID)) return 'Card ID Already exist.'
  if (cards.some((c) => c.cardID !== cardID && same(c.plateNumber, plateNumber))) return 'Plate Number Already exist.'
  return ''
}
