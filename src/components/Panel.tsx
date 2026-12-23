import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

const SIDES = {
  left: 'inset-y-0 left-0 w-[min(400px,88vw)] data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left',
  right: 'inset-y-0 right-0 w-[min(440px,92vw)] data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right',
  top: 'inset-x-0 top-0 max-h-[88dvh] data-[state=open]:slide-in-from-top-4 data-[state=closed]:slide-out-to-top-4',
};

type Props = { open: boolean; onOpenChange: (open: boolean) => void; title: string; side: keyof typeof SIDES; children: ReactNode; footer?: ReactNode; hideTitle?: boolean };

/** A sheet from the edge of the screen: menu, search, filters, "added". Focus stays inside; Esc closes it. */
export default function Panel({ open, onOpenChange, title, side, children, footer, hideTitle }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/30 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className={`fixed z-50 flex flex-col bg-paper shadow-[0_0_40px_rgba(51,46,57,.12)] outline-none duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out ${SIDES[side]}`}
        >
          <div className={`flex h-14 shrink-0 items-center justify-between pl-5 pr-2 ${side === 'top' ? 'shell' : 'border-b'}`}>
            <Dialog.Title className={hideTitle ? 'sr-only' : 'font-display text-lg'}>{title}</Dialog.Title>
            <Dialog.Close className="ml-auto grid size-11 place-items-center" aria-label="Close">
              <X className="size-5" strokeWidth={1.4} />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
          {footer && <div className="shrink-0 border-t p-5 pb-[max(20px,env(safe-area-inset-bottom))]">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
