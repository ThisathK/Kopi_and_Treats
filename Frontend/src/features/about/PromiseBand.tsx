import { CoffeeBean } from '@/components/illustrations/CoffeeBean'
import { promise } from '@/data/about'

/** Full-bleed espresso band with the "come in as a guest" promise. */
export function PromiseBand() {
  return (
    <section aria-label="Our promise" className="relative mt-24 overflow-hidden bg-espresso px-6 py-[88px] text-center text-cream">
      <CoffeeBean fill="var(--color-bean-600)" className="absolute top-[18%] left-[6%] w-16 -rotate-20 md:w-[110px]" />
      <CoffeeBean fill="var(--color-bean-500)" className="absolute right-[7%] bottom-[16%] w-20 rotate-[16deg] md:w-[130px]" />
      <div data-reveal className="relative mx-auto flex max-w-[900px] flex-col items-center gap-6">
        <p className="m-0 font-script text-tagline-sm text-orange">{promise.kicker}</p>
        <p className="m-0 font-display text-quote uppercase">
          {promise.lines[0]}
          <br />
          {promise.lines[1]}
        </p>
      </div>
    </section>
  )
}
