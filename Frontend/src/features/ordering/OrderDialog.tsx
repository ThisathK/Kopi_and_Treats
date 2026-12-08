import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { ArrowUpRightIcon, CloseIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { branches } from '@/data/branches'
import { deliveryPlatforms, orderDialog } from '@/data/ordering'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import type { DeliveryPlatformId } from '@/types/content'

type Props = {
  open: boolean
  /** The app the visitor picked; undefined = show every app per branch */
  platformId?: DeliveryPlatformId
  onClose: () => void
}

const branchThemes = {
  latte: 'bg-latte text-espresso',
  espresso: 'bg-espresso text-cream',
} as const

const linkBase =
  'flex items-center justify-between gap-3 rounded-[16px] no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift'

/**
 * Modal branch picker for online ordering. Uses the native <dialog> (showModal), which gives
 * focus trapping, Esc to close, an inert page behind it and focus restore on close.
 */
export function OrderDialog({ open, platformId, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const platform = deliveryPlatforms.find((p) => p.id === platformId)
  useLockBodyScroll(open)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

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
            <DisplayHeading as="h2" id="order-dialog-title" size="branchLg">
              {orderDialog.title}
            </DisplayHeading>
            <p className="m-0 font-script text-tagline-xs text-caramel">
              {platform ? orderDialog.viaPlatform(platform.name) : orderDialog.anyPlatform}
            </p>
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

        <p className="m-0 text-xs text-cocoa">{orderDialog.note}</p>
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
