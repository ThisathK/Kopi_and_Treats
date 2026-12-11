import { useEffect, useRef, type KeyboardEvent } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@/components/icons'
import { galleryPage } from '@/data/gallery'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import type { GalleryPhoto } from '@/types/content'

type Props = {
  photos: GalleryPhoto[]
  /** Index of the photo being shown; null = closed */
  index: number | null
  onChange: (index: number) => void
  onClose: () => void
}

const roundButton =
  'inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-pill bg-cream text-espresso shadow-lift transition-colors hover:bg-orange'

/**
 * Full-screen photo viewer on the native <dialog> (focus trap, Esc, inert page).
 * Left / right arrow keys and the side buttons step through the photos, wrapping at the ends.
 */
export function PhotoLightbox({ photos, index, onChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null
  const photo = open ? photos[index] : undefined
  useLockBodyScroll(open)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function step(by: number) {
    if (index === null) return
    onChange((index + by + photos.length) % photos.length)
  }

  function handleKey(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }

  const { lightbox } = galleryPage

  return (
    <dialog
      ref={ref}
      aria-label={photo?.alt}
      onClose={onClose}
      onKeyDown={handleKey}
      // A click outside the photo and controls lands on the dialog or the stage itself
      onClick={(e) => (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop) && onClose()}
      className="m-0 size-full max-h-none max-w-none border-0 bg-espresso p-0 text-cream backdrop:bg-transparent"
    >
      {photo && (
        <div data-backdrop="true" className="flex size-full flex-col items-center justify-center gap-4 px-4 py-6 sm:px-20">
          <button type="button" onClick={onClose} aria-label={lightbox.close} className={`${roundButton} absolute top-4 right-4`}>
            <CloseIcon size={22} />
          </button>

          <img
            key={photo.id}
            src={photo.full.src}
            alt={photo.alt}
            width={photo.full.width}
            height={photo.full.height}
            className="max-h-[calc(100dvh-140px)] w-auto max-w-full rounded-photo-lg object-contain shadow-banner"
          />

          <div data-backdrop="true" className="flex max-w-[640px] items-center gap-4">
            <button type="button" onClick={() => step(-1)} aria-label={lightbox.previous} className={`${roundButton} sm:absolute sm:top-1/2 sm:left-4 sm:-translate-y-1/2`}>
              <ChevronLeftIcon size={24} />
            </button>
            <p className="m-0 flex-1 text-center text-sm text-latte" aria-live="polite">
              {photo.alt}
              <span className="block text-xs font-bold tracking-label uppercase opacity-70">
                {(index ?? 0) + 1} / {photos.length}
              </span>
            </p>
            <button type="button" onClick={() => step(1)} aria-label={lightbox.next} className={`${roundButton} sm:absolute sm:top-1/2 sm:right-4 sm:-translate-y-1/2`}>
              <ChevronRightIcon size={24} />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
