import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { ArrowUpRightIcon, BagIcon, CalendarIcon, CloseIcon, WhatsAppIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { branches } from '@/data/branches'
import { gatheringForm, whatsappMessages } from '@/data/contact'
import { deliveryPlatforms, orderAhead, orderDialog } from '@/data/ordering'
import { GatheringForm } from '@/features/ordering/GatheringForm'
import type { OrderDialogView } from '@/features/ordering/orderDialogContext'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { whatsappUrl } from '@/lib/whatsapp'

type Props = {
  open: boolean
  view: OrderDialogView
  /** A choice in the order-ahead view: switch to the branch picker ('any') or the gathering form */
  onNavigate: (view: 'any' | 'gathering') => void
  /** Shown as a Back button when the current view was reached from the order-ahead view */
  onBack?: () => void
  onClose: () => void
}

const branchThemes = {
  latte: 'bg-latte text-espresso',
  espresso: 'bg-espresso text-cream',
} as const

const linkBase =
  'flex items-center justify-between gap-3 rounded-[16px] no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift'

/**
 * Modal for ordering: the "Order ahead" chooser, the gathering form, or the branch picker for the delivery apps.
 * Uses the native <dialog> (showModal), which gives focus trapping, Esc to close, an inert page
 * behind it and focus restore on close.
 */
export function OrderDialog({ open, view, onNavigate, onBack, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const shownView = useRef<OrderDialogView | null>(null)
  const ahead = view === 'ahead'
  const gathering = view === 'gathering'
  const platform = deliveryPlatforms.find((p) => p.id === view)
  useLockBodyScroll(open)

  let title = orderDialog.title
  let subtitle = orderDialog.anyPlatform
  let note = orderDialog.note
  if (ahead) [title, subtitle, note] = [orderAhead.title, orderAhead.tagline, orderAhead.note]
  else if (gathering) [title, subtitle, note] = [gatheringForm.title, gatheringForm.tagline, gatheringForm.note]
  else if (platform) subtitle = orderDialog.viaPlatform(platform.name)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // When the view changes inside an open dialog, the clicked button is gone: move focus to the new title
  useEffect(() => {
    if (open && shownView.current !== null && shownView.current !== view) headingRef.current?.focus()
    shownView.current = open ? view : null
  }, [open, view])

  return (
    <dialog
      ref={ref}
      aria-labelledby="order-dialog-title"
      onClose={onClose}
      // A click on the dialog element itself (not its content) is a click on the backdrop
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(520px,calc(100%-32px))] max-w-none rounded-section border-0 bg-cream-soft p-0 text-espresso shadow-banner backdrop:bg-espresso/70"
    >
      <div className="flex flex-col gap-5 p-[clamp(20px,4vw,32px)]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <DisplayHeading
              as="h2"
              id="order-dialog-title"
              ref={headingRef}
              tabIndex={-1}
              size="branchLg"
              className="outline-none"
            >
              {title}
            </DisplayHeading>
            <p className="m-0 font-script text-tagline-xs text-caramel">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {onBack && !ahead && (
          <button
            type="button"
            onClick={onBack}
            className="-mt-2 cursor-pointer self-start text-sm font-bold text-espresso underline underline-offset-2 hover:text-caramel"
          >
            ← {orderAhead.back}
          </button>
        )}

        {gathering && <GatheringForm onSubmitted={onClose} />}

        {ahead && <AheadOptions onNavigate={onNavigate} onClose={onClose} />}

        {!ahead && !gathering && (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {branches.map((branch) => (
              <li key={branch.id}>
                {platform ? (
                  <a
                    href={branch.orderLinks[platform.id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className={clsx(linkBase, 'px-5 py-4', branchThemes[branch.theme])}
                  >
                    <BranchLabel name={branch.name} address={branch.address} />
                    <ArrowUpRightIcon size={20} className="shrink-0" />
                  </a>
                ) : (
                  <div className={clsx('flex flex-col gap-3 rounded-[16px] px-5 py-4', branchThemes[branch.theme])}>
                    <BranchLabel name={branch.name} address={branch.address} />
                    <div className="flex flex-wrap gap-2">
                      {deliveryPlatforms.map((p) => (
                        <a
                          key={p.id}
                          href={branch.orderLinks[p.id]}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          aria-label={`${p.cta}, ${branch.name} branch`}
                          className={clsx(
                            linkBase,
                            'min-h-11 flex-1 basis-[180px] px-4 text-sm font-bold',
                            p.id === 'pickme' ? 'bg-orange text-espresso' : 'bg-espresso-deep text-cream',
                          )}
                        >
                          {p.name}
                          <ArrowUpRightIcon size={16} className="shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        <p className="m-0 text-xs text-cocoa">{note}</p>
      </div>
    </dialog>
  )
}

function BranchLabel({ name, address }: { name: string; address: string }) {
  return (
    <span className="flex flex-col">
      <span className="font-display text-[26px] leading-none uppercase">{name}</span>
      <span className="text-sm opacity-80">{address}</span>
    </span>
  )
}

const aheadTile = clsx(linkBase, 'w-full cursor-pointer px-5 py-4 text-left')

/** The three "Order ahead" choices: food → delivery apps, gathering → form, something else → WhatsApp pre-typed. */
function AheadOptions({ onNavigate, onClose }: { onNavigate: Props['onNavigate']; onClose: () => void }) {
  const { food, gathering, other } = orderAhead.options
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      <li>
        <button type="button" onClick={() => onNavigate('any')} className={clsx(aheadTile, 'bg-orange text-espresso')}>
          <OptionLabel {...food} />
          <BagIcon size={22} className="shrink-0" />
        </button>
      </li>
      <li>
        <button type="button" onClick={() => onNavigate('gathering')} className={clsx(aheadTile, 'bg-latte text-espresso')}>
          <OptionLabel {...gathering} />
          <CalendarIcon size={22} className="shrink-0" />
        </button>
      </li>
      <li>
        <a
          href={whatsappUrl(whatsappMessages.other)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className={clsx(aheadTile, 'bg-espresso text-cream')}
        >
          <OptionLabel {...other} />
          <WhatsAppIcon size={22} className="shrink-0" />
        </a>
      </li>
    </ul>
  )
}

function OptionLabel({ title, body }: { title: string; body: string }) {
  return (
    <span className="flex flex-col gap-1">
      <span className="font-display text-[24px] leading-none uppercase">{title}</span>
      <span className="text-sm opacity-80">{body}</span>
    </span>
  )
}
