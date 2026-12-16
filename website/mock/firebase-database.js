// Local stand-in for `firebase/database`, used only when NEXT_PUBLIC_MOCK_DB=1
// (see next.config.js). Keeps an in-memory tree seeded from ./seed.js and
// mirrors it to localStorage so state survives reloads. It never opens a
// network connection.
import { buildSeed } from './seed'

const STORAGE_KEY = 'bus-alley-mock-db-v1'
const listeners = new Map() // path -> Set<callback>
let tree = null

function load() {
  if (tree) return tree
  try {
    const saved = typeof window !== 'undefined' && window.localStorage.getItem(STORAGE_KEY)
    tree = saved ? JSON.parse(saved) : buildSeed()
  } catch (e) {
    tree = buildSeed()
  }
  return tree
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tree))
  } catch (e) {}
}

const clean = (path) => path.split('/').filter(Boolean)

function read(path) {
  let node = load()
  for (const key of clean(path)) {
    if (node == null || typeof node !== 'object') return null
    node = node[key]
  }
  return node === undefined ? null : node
}

function write(path, value) {
  const keys = clean(path)
  let node = load()
  keys.slice(0, -1).forEach((key) => {
    if (node[key] == null || typeof node[key] !== 'object') node[key] = {}
    node = node[key]
  })
  const last = keys[keys.length - 1]
  if (value === null) delete node[last]
  else node[last] = value
  persist()
  notify()
}

function notify() {
  listeners.forEach((set, path) => {
    set.forEach((cb) => cb({ val: () => structuredClone(read(path)) }))
  })
}

export const getDatabase = () => ({ mock: true })
export const ref = (db, path = '/') => ({ path })

export function onValue(reference, callback) {
  const { path } = reference
  if (!listeners.has(path)) listeners.set(path, new Set())
  listeners.get(path).add(callback)
  setTimeout(() => callback({ val: () => structuredClone(read(path)) }), 0)

  // Stand-in for the ESP32 admin reader: while "Add Card" waits for a scan,
  // present a new invented card after a few seconds.
  if (path === 'card/id' || path === '/card/id') {
    setTimeout(() => {
      if (read('card/id') === 'NO CARD DETECTED') {
        const uid = [0, 1, 2, 3]
          .map(() => Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0'))
          .join(' ')
        write('card/id', uid)
      }
    }, 3500)
  }
  return () => listeners.get(path)?.delete(callback)
}

export const set = (reference, value) => Promise.resolve(write(reference.path, value))
export const remove = (reference) => Promise.resolve(write(reference.path, null))
export const update = (reference, values) => {
  const current = read(reference.path) || {}
  return Promise.resolve(write(reference.path, { ...current, ...values }))
}
