import { useState } from 'react'
import { galleryPage } from '@/data/gallery'
import { PhotoLightbox } from '@/features/gallery/PhotoLightbox'
import type { GalleryPhoto } from '@/types/content'

/** Number of photos loaded eagerly (roughly the first screen) */
const EAGER = 4

/**
 * Masonry grid of guest photos (CSS columns: 2 → 3 → 4), keeping each photo's own shape.
 * Each photo is a button that opens it in the lightbox.
 */
export function GuestPhotoGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <ul aria-label={galleryPage.gridLabel} className="m-0 list-none columns-2 gap-3 p-0 sm:columns-3 sm:gap-[18px] lg:columns-4">
        {photos.map((photo, i) => (
          <li key={photo.id} data-reveal className="mb-3 break-inside-avoid sm:mb-[18px]">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={galleryPage.viewLabel(photo.alt)}
              onClick={() => setOpenIndex(i)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-photo-lg bg-latte-deep p-0"
            >
              <img
                src={photo.thumb.src}
                alt=""
                width={photo.thumb.width}
                height={photo.thumb.height}
                loading={i < EAGER ? 'eager' : 'lazy'}
                decoding="async"
                className="block h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      <PhotoLightbox photos={photos} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
    </>
  )
}
