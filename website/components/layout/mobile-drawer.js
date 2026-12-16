import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { NavList } from './sidebar'

export function MobileDrawer({ open, onOpenChange, onAddCard }) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 lg:hidden" />
        <DialogPrimitive.Content className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-rail text-white shadow-2xl lg:hidden">
          <DialogPrimitive.Title className="sr-only">Navigation</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Switch between sections</DialogPrimitive.Description>
          <div className="flex h-14 items-center justify-end px-3">
            <DialogPrimitive.Close aria-label="Close menu" className="p-2 text-white/80 hover:text-white">
              <X className="size-5" />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto border-t border-rail-line">
            <NavList label="Main (menu)" onNavigate={() => onOpenChange(false)} onAddCard={onAddCard} />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
