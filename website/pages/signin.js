import { useEffect, useState } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { Eye, EyeOff, ShieldHalf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/field'
import { signIn } from '@/lib/auth'
import { cn } from '@/lib/utils'
import photo1 from '../public/images/signin_images/1.png'
import photo2 from '../public/images/signin_images/2.jpeg'
import photo3 from '../public/images/signin_images/3.jpg'
import photo4 from '../public/images/signin_images/4.jpeg'
import photo5 from '../public/images/signin_images/5.jpeg'

const PHOTOS = [photo1, photo2, photo3, photo4, photo5]
const PHOTO_SECONDS = 8

/**
 * The terminal photos the original cycled through behind its sign-in box.
 *
 * The cross-fade is driven in React rather than by one long CSS animation, so a
 * photo is only put in the page shortly before its turn. The sign-in screen used
 * to fetch all five at once (about 840 KiB); now it loads one, and the next is
 * fetched while the current one is still showing.
 */
function TerminalPhotos() {
  const [current, setCurrent] = useState(0)
  const [mounted, setMounted] = useState(1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    // Fetch the second photo once the page has settled, then stay one ahead.
    const warm = setTimeout(() => setMounted((n) => Math.max(n, 2)), 3000)
    const tick = setInterval(() => {
      setCurrent((i) => {
        const next = (i + 1) % PHOTOS.length
        setMounted((n) => Math.max(n, Math.min(PHOTOS.length, next + 2)))
        return next
      })
    }, PHOTO_SECONDS * 1000)
    return () => {
      clearTimeout(warm)
      clearInterval(tick)
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
      {PHOTOS.slice(0, mounted).map((photo, i) => (
        <Image
          key={i}
          data-photo={i}
          src={photo}
          alt=""
          fill
          priority={i === 0}
          loading={i === 0 ? undefined : 'eager'}
          quality={65}
          sizes="(min-width: 1024px) 62vw, 100vw"
          className={cn('object-cover transition-opacity duration-1000 ease-linear', i === current ? 'opacity-100' : 'opacity-0')}
        />
      ))}
    </div>
  )
}

const Signin = () => {
  const [show, setShow] = useState(false)
  const [error, setError] = useState(false)
  const router = useRouter()

  const submitHandler = (event) => {
    event.preventDefault()
    const username = event.target.username.value
    const password = event.target.password.value

    if (username !== 'admin' || password !== '123') {
      setError(true)
      setTimeout(() => setError(false), 2500)
    } else {
      signIn()
      router.push('/')
    }
  }

  return (
    <>
      <Head>
        <title>Sign in | RFID Management System</title>
        <meta name="description" content="Sign in to the Bus Alley RFID Management System to manage bus cards, departures and billing at the Farmers Market and Transportation Terminal." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-[minmax(26rem,32rem)_1fr] lg:grid-rows-1">
        <main className="order-2 flex flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:order-1 lg:px-14">
          <form onSubmit={submitHandler} noValidate className="w-full max-w-sm">
            <div className="mb-8 flex items-center gap-2">
              <ShieldHalf className="size-8" strokeWidth={2.2} />
              <span className="text-lg font-bold">RFID Management System</span>
            </div>
            <h1 className="mb-1 text-2xl font-semibold">Sign in</h1>

            <div className="min-h-12 pt-3" aria-live="polite">
              {error && (
                <p role="alert" className="border-l-2 border-danger bg-danger-wash px-3 py-2 text-sm text-danger-ink">
                  Incorrect username or password.
                </p>
              )}
            </div>

            <label htmlFor="username" className="sr-only">Username</label>
            <Input id="username" name="username" variant="underline" autoComplete="username" placeholder="Enter username" className="mb-4 h-11" />

            <label htmlFor="password" className="sr-only">Password</label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                variant="underline"
                type={show ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter password"
                className="h-11 pr-9"
              />
              <button
                type="button"
                aria-label={show ? 'Hide password' : 'Show password'}
                aria-pressed={show}
                onClick={() => setShow(!show)}
                className="absolute top-1/2 right-1 -translate-y-1/2 p-1.5 text-ink-soft hover:text-ink"
              >
                {show ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
              </button>
            </div>

            <p className="mt-6 text-sm">
              No account?{' '}
              <button type="button" onClick={() => router.push('/developing')} className="font-semibold text-primary hover:underline">
                Create one!
              </button>
            </p>
            <div className="mt-6 flex justify-end">
              <Button type="submit" size="lg" className="px-9">Sign in</Button>
            </div>
          </form>
        </main>
        <div className="relative order-1 h-44 sm:h-64 lg:order-2 lg:h-auto">
          <TerminalPhotos />
        </div>
      </div>
    </>
  )
}

export default Signin
