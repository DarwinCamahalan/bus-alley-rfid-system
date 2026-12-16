import { useEffect, useState } from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import { AppShell } from '@/components/layout/app-shell'
import { isSignedIn } from '@/lib/auth'
import { VIEWS } from '@/lib/constants'
import { SET_MENU_CHOICE } from '@/redux/reducers/menu'

const SECTION_DESCRIPTIONS = {
  '1': 'Authenticated RFID bus cards at the Farmers Market and Transportation Terminal: add a card from the admin reader, search, filter and update or remove one.',
  '2': 'Departures and revenue per month, share by company and the busiest buses, for one year at a time.',
  '3': 'Every departure recorded at the gate, with search, company and date filters, sorting and a CSV export.',
  '4': 'Count the buses that departed for one company in one month, work out the fee due and print the billing statement.',
  '5': 'The billing statement PDFs already issued, by company and month.',
}

const loading = () => <div className="h-64 animate-pulse bg-stripe" aria-hidden />
const VIEW_COMPONENTS = {
  '1': dynamic(() => import('@/components/cards/cards-view'), { loading }),
  '2': dynamic(() => import('@/components/analytics/analytics-view'), { ssr: false, loading }),
  '3': dynamic(() => import('@/components/departures/departures-view'), { loading }),
  '4': dynamic(() => import('@/components/revenue/revenue-view'), { ssr: false, loading }),
  '5': dynamic(() => import('@/components/billing/billing-view'), { loading }),
}

const MainPage = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const { menuChoice } = useSelector((state) => state.menu)
  const [ready, setReady] = useState(false)

  // The dashboard is only for signed-in users, as before (client-side check)
  useEffect(() => {
    if (!isSignedIn()) router.replace('/signin')
    else setReady(true)
  }, [router])

  // ?view=analytics opens that section directly
  useEffect(() => {
    if (!router.isReady) return
    const match = VIEWS.find((v) => v.slug === router.query.view)
    if (match) dispatch(SET_MENU_CHOICE(match.id))
  }, [router.isReady, router.query.view, dispatch])

  if (!ready) return null
  const View = VIEW_COMPONENTS[menuChoice] || VIEW_COMPONENTS['1']
  const section = VIEWS.find((v) => v.id === menuChoice) || VIEWS[0]

  return (
    <>
      <Head>
        {/* A title and description per section, so no two views share them */}
        <title>{`${section.label} | RFID Management System`}</title>
        <meta name="description" content={SECTION_DESCRIPTIONS[section.id]} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <AppShell>
        <View />
      </AppShell>
    </>
  )
}

export default MainPage
