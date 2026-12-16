import { useEffect, useState } from 'react'
import { Toaster } from 'sonner'
import { DesktopSidebar } from './sidebar'
import { MobileDrawer } from './mobile-drawer'
import { Topbar } from './topbar'
import { ShellContext } from './shell-context'
import { AddCardDialog } from '@/components/cards/add-card-dialog'

const RAIL_KEY = 'bus-alley-rail-collapsed'

export function AppShell({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [addOpen, setAddOpen] = useState(false)

  useEffect(() => {
    setCollapsed(localStorage.getItem(RAIL_KEY) === '1')
  }, [])

  const toggleRail = () => {
    setCollapsed((prev) => {
      localStorage.setItem(RAIL_KEY, prev ? '0' : '1')
      return !prev
    })
  }

  return (
    <ShellContext.Provider value={{ openAddCard: () => setAddOpen(true) }}>
      <a
        href="#main"
        className="sr-only z-50 bg-primary px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <div className="flex min-h-dvh">
        <DesktopSidebar collapsed={collapsed} onToggle={toggleRail} onAddCard={() => setAddOpen(true)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar onOpenMenu={() => setDrawer(true)} />
          <main id="main" tabIndex={-1} className="w-full flex-1 space-y-4 p-4 outline-none sm:p-5">
            {children}
          </main>
        </div>
      </div>
      <MobileDrawer open={drawer} onOpenChange={setDrawer} onAddCard={() => setAddOpen(true)} />
      <AddCardDialog open={addOpen} onOpenChange={setAddOpen} />
      <Toaster
        position="bottom-right"
        closeButton
        toastOptions={{ classNames: { toast: '!rounded-none !border-0 !border-l-4 !border-l-[#3f7d20] !shadow-panel' } }}
      />
    </ShellContext.Provider>
  )
}
