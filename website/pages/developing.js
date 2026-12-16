import Head from 'next/head'
import { useRouter } from 'next/router'
import { ArrowLeft, Construction } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Developing = () => {
  const router = useRouter()
  return (
    <>
      <Head>
        <title>Under Maintenance | RFID Management System</title>
        <meta name="description" content="This part of the RFID Management System is still being built. Go back to the section you came from." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="flex min-h-dvh items-center justify-center px-5 py-10">
        <div className="w-full max-w-md bg-white p-8 shadow-panel">
          <h1 className="text-3xl font-bold">Oops...</h1>
          <p className="mt-1">We are still developing this feature.</p>
          {/* Was a 512px raster line drawing; now the same lucide set the rest of the app uses */}
          <div className="my-6 flex justify-center">
            <Construction className="size-40 text-ink-soft" strokeWidth={1.1} aria-hidden />
          </div>
          <Button variant="secondary" onClick={() => router.back()}>
            <ArrowLeft aria-hidden /> Go Back
          </Button>
        </div>
      </main>
    </>
  )
}

export default Developing
