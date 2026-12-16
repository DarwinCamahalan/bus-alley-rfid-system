import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ChevronDown, ChevronRight, Menu, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { VIEWS } from '@/lib/constants'
import { SET_MENU_CHOICE } from '@/redux/reducers/menu'
import { NAV_ICONS } from './nav-items'

const row = 'flex w-full items-center gap-3 border-b border-rail-line px-5 py-4 text-left text-[0.85rem] font-semibold transition-colors'

/** Navigation shared by the desktop sidebar and the mobile drawer */
export function NavList({ collapsed, onNavigate, onAddCard, label = 'Main' }) {
  const dispatch = useDispatch()
  const { menuChoice } = useSelector((s) => s.menu)
  const [open, setOpen] = useState(true)

  return (
    <nav aria-label={label}>
      {VIEWS.map((view) => {
        const Icon = NAV_ICONS[view.id]
        const active = menuChoice === view.id
        const isCards = view.id === '1'
        return (
          <div key={view.id}>
            <button
              type="button"
              title={collapsed ? view.label : undefined}
              aria-current={active ? 'page' : undefined}
              aria-expanded={isCards ? open : undefined}
              onClick={() => {
                dispatch(SET_MENU_CHOICE(view.id))
                if (isCards) setOpen((o) => !o)
                else onNavigate?.()
              }}
              className={cn(
                row,
                collapsed && 'justify-center px-0',
                active ? 'bg-black text-white shadow-[inset_3px_0_0_var(--primary)]' : 'text-white/80 hover:bg-black/45 hover:text-white'
              )}
            >
              <Icon className="size-5 shrink-0" />
              {!collapsed && <span className="flex-1 truncate">{view.label}</span>}
              {!collapsed && isCards && (open ? <ChevronDown className="size-4 opacity-70" /> : <ChevronRight className="size-4 opacity-70" />)}
            </button>
            {isCards && open && !collapsed && (
              <button
                type="button"
                onClick={() => {
                  onAddCard()
                  onNavigate?.()
                }}
                className={cn(row, 'pl-12 font-normal text-white/80 hover:bg-black/45 hover:text-white')}
              >
                <Plus className="size-4" /> Add Card
              </button>
            )}
          </div>
        )
      })}
    </nav>
  )
}

export function DesktopSidebar({ collapsed, onToggle, onAddCard }) {
  return (
    <aside className={cn('hidden shrink-0 bg-rail text-white shadow-panel transition-[width] duration-200 lg:block', collapsed ? 'w-16' : 'w-64')}>
      <div className="sticky top-0 flex h-dvh flex-col">
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={cn('flex h-14 shrink-0 items-center px-5 text-white/90 hover:text-white', collapsed && 'justify-center px-0')}
        >
          <Menu className="size-6" />
        </button>
        <div className="flex-1 overflow-y-auto border-t border-rail-line">
          <NavList collapsed={collapsed} onAddCard={onAddCard} />
        </div>
      </div>
    </aside>
  )
}
