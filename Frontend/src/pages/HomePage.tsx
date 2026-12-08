import { Container } from '@/components/layout/Container'
import { BranchesSection } from '@/features/branches/BranchesSection'
import { GallerySection } from '@/features/gallery/GallerySection'
import { ReviewBanner } from '@/features/gallery/ReviewBanner'
import { FeatureChips } from '@/features/home/FeatureChips'
import { GatheringsBanner } from '@/features/home/GatheringsBanner'
import { HeroSection } from '@/features/home/HeroSection'
import { MenuPreview } from '@/features/home/MenuPreview'
import { OffersSection } from '@/features/home/OffersSection'
import { OrderBanner } from '@/features/ordering/OrderBanner'
import { OrderDialogProvider } from '@/features/ordering/OrderDialogProvider'

export function HomePage() {
  return (
    <>
      <title>Kopi &amp; Treats — Sip. Savour. Smile</title>
      <HeroSection />
      <OrderDialogProvider>
        <main id="main">
          <Container className="flex flex-col gap-7 pt-14">
            <FeatureChips />
            <MenuPreview />
            <OrderBanner />
            <GatheringsBanner />
            <OffersSection />
            <BranchesSection />
            <GallerySection />
            <ReviewBanner />
          </Container>
        </main>
      </OrderDialogProvider>
    </>
  )
}
