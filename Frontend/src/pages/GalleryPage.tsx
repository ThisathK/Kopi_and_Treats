import { Container } from '@/components/layout/Container'
import { PageHero } from '@/components/layout/PageHero'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { galleryPage } from '@/data/gallery'
import { guestPhotos } from '@/data/guests'
import { galleryPageNav } from '@/data/navigation'
import { GuestPhotoGrid } from '@/features/gallery/GuestPhotoGrid'

export function GalleryPage() {
  const { hero, cta } = galleryPage
  return (
    <>
      <title>Gallery — Kopi &amp; Treats</title>
      <PageHero links={galleryPageNav} kicker={hero.kicker} title={hero.title} intro={hero.intro} introClassName="max-w-[560px]" />
      <main id="main">
        <Container className="flex flex-col gap-7 pt-16">
          <GuestPhotoGrid photos={guestPhotos} />
          <div className="mt-8">
            <CtaBanner id="gallery-cta" title={cta.title} tagline={cta.tagline} primary={cta.primary} secondary={cta.secondary} />
          </div>
        </Container>
      </main>
    </>
  )
}
