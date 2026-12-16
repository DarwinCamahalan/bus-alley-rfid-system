import { AUTH_KEY } from './constants'

// The original app only checks admin / 123 on the client; the flag just lets a
// reload of the dashboard stay signed in for the browser session.
export const isSignedIn = () => typeof window !== 'undefined' && sessionStorage.getItem(AUTH_KEY) === '1'
export const signIn = () => sessionStorage.setItem(AUTH_KEY, '1')
export const signOut = () => sessionStorage.removeItem(AUTH_KEY)
