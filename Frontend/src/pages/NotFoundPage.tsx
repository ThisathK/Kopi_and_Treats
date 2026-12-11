import { Container } from '@/components/layout/Container'
import { HeroBand } from '@/components/layout/HeroBand'
import { Button } from '@/components/ui/Button'
import { DisplayHeading } from '@/components/ui/DisplayHeading'

export function NotFoundPage() {
  return (
    <HeroBand>
      <main id="main">
        <Container size="wide" className="flex flex-col items-center gap-6 py-24 text-center">
          <DisplayHeading enter={0} as="h1" size="section">
            Spilt the kopi
          </DisplayHeading>
          <p data-enter="1" className="m-0 max-w-[440px] text-lead text-latte">
            We couldn&apos;t find that page. Head back home — there&apos;s a warm cup waiting.
          </p>
          <div data-enter="2">
            <Button href="/" variant="primary">
              Back to home →
            </Button>
          </div>
        </Container>
      </main>
    </HeroBand>
  )
}
