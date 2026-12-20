import { Container } from '@/components/layout/Container'
import { BranchesSection } from '@/features/branches/BranchesSection'
import { ContactSection } from '@/features/contact/ContactSection'
import { GallerySection } from '@/features/gallery/GallerySection'
import { ReviewBanner } from '@/features/gallery/ReviewBanner'
import { FaqSection } from '@/features/home/FaqSection'
import { FeatureChips } from '@/features/home/FeatureChips'
import { GatheringsBanner } from '@/features/home/GatheringsBanner'
import { HeroSection } from '@/features/home/HeroSection'
import { MenuPreview } from '@/features/home/MenuPreview'
import { OffersSection } from '@/features/home/OffersSection'
import { Snowfall } from '@/features/home/Snowfall'
import { OrderBanner } from '@/features/ordering/OrderBanner'

export function HomePage() {
  return (
    <>
      <Snowfall />
      <HeroSection />
      <main id="main">
        <Container className="flex flex-col gap-7 pt-14">
          <FeatureChips />
          <MenuPreview />
          <OrderBanner />
          <GatheringsBanner />
          <OffersSection />
          <BranchesSection />
          <GallerySection />
          <FaqSection />
          <ReviewBanner />
          <ContactSection />
        </Container>
      </main>
    </>
  )
}
