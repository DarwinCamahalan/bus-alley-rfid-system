import { useEffect, useState } from 'react'
import { ref, onValue } from 'firebase/database'
import { db } from '@/components/firebaseConfig'

/** Live list of the values stored under a Realtime Database path. */
export function useRtdbList(path) {
  const [state, setState] = useState({ data: [], loading: true })

  useEffect(() => {
    const unsubscribe = onValue(ref(db, path), (snapshot) => {
      const value = snapshot.val()
      setState({ data: value ? Object.values(value) : [], loading: false })
    })
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [path])

  return state
}
