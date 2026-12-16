import { useEffect, useState } from 'react'
import { ref, onValue, set } from 'firebase/database'
import { db } from '@/components/firebaseConfig'
import { NO_CARD } from '@/lib/constants'

/**
 * While `active`, resets /card to "no card" and follows /card/id, which the
 * admin card reader (ESP32) writes when a card is tapped.
 */
export function useCardScanner(active) {
  const [cardID, setCardID] = useState(NO_CARD)

  useEffect(() => {
    if (!active) return undefined
    setCardID(NO_CARD)
    set(ref(db, '/card'), { id: NO_CARD })
    const unsubscribe = onValue(ref(db, 'card/id'), (snapshot) => {
      const value = snapshot.val()
      if (value !== null) setCardID(value)
    })
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [active])

  return { cardID, scanned: cardID !== NO_CARD, reset: () => setCardID(NO_CARD) }
}
