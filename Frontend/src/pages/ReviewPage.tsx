import { Container } from '@/components/layout/Container'
import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { reviewPage } from '@/data/gallery'
import { reviewPageNav } from '@/data/navigation'
import { ReviewBanner } from '@/features/gallery/ReviewBanner'

/** /review: QR code landing page in the cafés, with one Google-review button per branch. */
export function ReviewPage() {
  return (
    <>
      <PageHero
        links={reviewPageNav}
        kicker={reviewPage.kicker}
        title={reviewPage.title}
        intro={reviewPage.intro}
        bottomClassName="pb-16"
      />
      <main id="main">
        <Container className="flex flex-col items-center gap-8 pt-12">
          <ReviewBanner />
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/menu" variant="dark">
              See the menu →
            </Button>
            <Button href="/" variant="outline-dark">
              Back to home
            </Button>
          </div>
        </Container>
      </main>
    </>
  )
}
