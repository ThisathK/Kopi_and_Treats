import { Container } from '@/components/layout/Container'
import { HeroBand } from '@/components/layout/HeroBand'
import { OrderAheadBadge } from '@/components/illustrations/OrderAheadBadge'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { images } from '@/data/images'
import { homeNav } from '@/data/navigation'

export function HeroSection() {
  const cup = images.icedCoffee
  return (
    <HeroBand links={homeNav}>
      <section id="top" aria-labelledby="hero-title">
        <Container size="wide" className="flex flex-col items-center pt-8 text-center md:pt-12">
          <DisplayHeading enter={0} as="h1" id="hero-title" size="hero" className="mt-6 text-cream">
            Brewed
            <br />
            like home
          </DisplayHeading>
          <p data-enter="1" className="m-0 mt-6 max-w-[520px] text-lead text-latte">
            A family café in Galle and Dalawella, near Unawatuna, with rich, slow kopi and brownies baked fresh every day. The kind of place you came for one cup and stayed for three.
          </p>

          {/*
            The cup is cropped to its top ~75% (down to the sleeve logo) so the next section looks like it covers the bottom.
            --cup-h is the full (uncropped) image height; the wrapper shows only part of it.
          */}
          <div data-enter="2" className="relative mt-8 [--cup-h:clamp(420px,46vw,660px)]">
            <div className="h-[calc(var(--cup-h)*0.75)] overflow-hidden">
              <img
                src={cup.src}
                alt={cup.alt}
                width={cup.width}
                height={cup.height}
                fetchPriority="high"
                className="block h-(--cup-h) w-auto drop-shadow-[0_24px_32px_rgb(0_0_0/0.35)]"
              />
            </div>
            <OrderAheadBadge className="absolute top-[14%] left-[calc(100%-20px)] w-24 sm:w-[120px] md:left-[calc(100%+12px)] md:w-[150px]" />
          </div>
        </Container>
      </section>
    </HeroBand>
  )
}
