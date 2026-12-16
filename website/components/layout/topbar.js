import { useState } from 'react'
import { useRouter } from 'next/router'
import * as Dropdown from '@radix-ui/react-dropdown-menu'
import { ChevronDown, LogOut, Menu, Settings, ShieldHalf } from 'lucide-react'
import { VERSION } from '@/lib/constants'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { signOut } from '@/lib/auth'

const item =
  'flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm outline-none data-[highlighted]:bg-hover'

export function Topbar({ onOpenMenu }) {
  const router = useRouter()
  const [confirm, setConfirm] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 bg-white px-4 shadow-panel">
      <button type="button" aria-label="Open menu" onClick={onOpenMenu} className="-ml-1 p-1.5 text-ink hover:bg-hover lg:hidden">
        <Menu className="size-6" />
      </button>
      <ShieldHalf className="size-7 shrink-0" strokeWidth={2.2} aria-hidden />
      {/* The only h1 on the dashboard; each section's Panel title is the h2 under it. */}
      <h1 className="min-w-0 truncate text-[1.05rem] font-bold">
        RFID Management System <span className="hidden text-[0.85em] font-normal text-ink-soft sm:inline">({VERSION})</span>
      </h1>

      <Dropdown.Root>
        <Dropdown.Trigger asChild>
          {/* The accessible name has to contain the visible word "Admin" */}
          <button type="button" className="ml-auto flex items-center gap-1 px-2 py-1.5 text-sm hover:bg-hover" aria-label="Admin account menu">
            <span>Admin</span>
            <ChevronDown className="size-4" />
          </button>
        </Dropdown.Trigger>
        <Dropdown.Portal>
          <Dropdown.Content align="end" sideOffset={4} className="z-50 w-40 bg-white py-1 shadow-panel">
            <Dropdown.Item onSelect={() => router.push('/developing')} className={item}>
              <Settings className="size-4" /> Settings
            </Dropdown.Item>
            <Dropdown.Item onSelect={() => setConfirm(true)} className={item}>
              <LogOut className="size-4" /> Sign out
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown.Portal>
      </Dropdown.Root>

      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent title="Sign out" hideClose className="max-w-xs">
          <p className="text-sm">Are you sure?</p>
          <div className="mt-6 flex justify-end text-sm font-semibold">
            <button type="button" onClick={() => setConfirm(false)} className="px-5 py-2 hover:bg-danger hover:text-white">
              No
            </button>
            <button
              type="button"
              onClick={() => {
                signOut()
                router.push('/signin')
              }}
              className="px-5 py-2 hover:bg-primary hover:text-white"
            >
              Yes
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  )
}
