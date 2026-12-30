import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { ArrowUpRightIcon, CloseIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { reviewDialog, reviewPlatforms } from '@/data/gallery'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import type { Branch, ReviewPlatformId } from '@/types/content'

const platformStyles: Record<ReviewPlatformId, string> = {
  google: 'bg-orange text-espresso',
  tripadvisor: 'bg-latte text-espresso',
}

type Props = {
  /** The branch being reviewed; null keeps the dialog closed */
  branch: Branch | null
  onClose: () => void
}

/** "Google or Tripadvisor?": opened by a branch button in ReviewBanner. Native <dialog>, like OrderDialog. */
export function ReviewDialog({ branch, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = branch !== null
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
      aria-labelledby="review-dialog-title"
      onClose={onClose}
      // A click on the dialog element itself (not its content) is a click on the backdrop
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(520px,calc(100%-32px))] max-w-none rounded-section border-0 bg-cream-soft p-0 text-espresso shadow-banner backdrop:bg-espresso/70"
    >
      {branch && (
        <div className="flex flex-col gap-5 p-[clamp(20px,4vw,32px)]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-2">
              <DisplayHeading as="h2" id="review-dialog-title" size="branchLg">
                {reviewDialog.title(branch.name)}
              </DisplayHeading>
              <p className="m-0 font-script text-tagline-xs text-caramel">{reviewDialog.tagline}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {reviewPlatforms.map((platform) => (
              <li key={platform.id}>
                <a
                  href={branch.reviewLinks[platform.id]}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className={clsx(
                    'flex items-center justify-between gap-3 rounded-[16px] px-5 py-4 no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift',
                    platformStyles[platform.id],
                  )}
                >
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-[26px] leading-none uppercase">{platform.name}</span>
                    <span className="text-sm opacity-80">{platform.body}</span>
                  </span>
                  <ArrowUpRightIcon size={20} className="shrink-0" />
                </a>
              </li>
            ))}
          </ul>

          <p className="m-0 text-xs text-cocoa">{reviewDialog.note}</p>
        </div>
      )}
    </dialog>
  )
}
