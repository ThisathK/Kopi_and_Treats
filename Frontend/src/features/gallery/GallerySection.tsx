import clsx from 'clsx'
import { Button } from '@/components/ui/Button'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { galleryCta, galleryHeading, galleryPageCta, galleryTiles } from '@/data/gallery'
import type { GalleryTile } from '@/types/content'

const shapes: Record<GalleryTile['shape'], string> = {
  large: 'col-span-2 row-span-2',
  tall: 'row-span-2',
  regular: '',
}

/** "Life at the corner": photo mosaic (2 columns on mobile, 5 on desktop) + links to the gallery page and Instagram. */
export function GallerySection() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="mt-6 flex flex-col items-center gap-6">
      <SectionHeading id="gallery-title" {...galleryHeading} />
      <ul className="m-0 grid w-full list-none auto-rows-[150px] grid-cols-2 gap-3 p-0 sm:auto-rows-[200px] sm:gap-[18px] lg:auto-rows-[210px] lg:grid-cols-5">
        {galleryTiles.map((tile) => (
          <li key={tile.id} data-reveal className={clsx('min-w-0', shapes[tile.shape])}>
            <PhotoFrame
              image={tile.image}
              placeholder={tile.label}
              placeholderStyle="tag"
              className={clsx('size-full rounded-photo-lg', tile.wellClassName)}
            />
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={galleryPageCta.href} variant="dark" size="md">
          {galleryPageCta.label}
        </Button>
        <Button href={galleryCta.href} variant="outline-dark" size="md">
          {galleryCta.label}
        </Button>
      </div>
    </section>
  )
}
