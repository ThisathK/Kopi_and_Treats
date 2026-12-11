import clsx from 'clsx'
import { Container } from '@/components/layout/Container'
import { HeroBand } from '@/components/layout/HeroBand'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import type { NavLink } from '@/types/content'

type Props = {
  links: NavLink[]
  /** Optima line above the title */
  kicker: string
  title: string
  intro: string
  /** Tailwind classes for the intro width and the band's bottom padding (they differ per design) */
  introClassName?: string
  bottomClassName?: string
}

/** Inner-page hero (Menu, About): kicker, big display title and an intro line on the espresso band. */
export function PageHero({ links, kicker, title, intro, introClassName = 'max-w-[520px]', bottomClassName = 'pb-24' }: Props) {
  return (
    <HeroBand links={links}>
      <section id="top" aria-labelledby="page-hero-title">
        <Container size="wide" className={clsx('flex flex-col items-center pt-6 text-center lg:pt-10', bottomClassName)}>
          <p data-enter="0" className="m-0 font-script text-tagline-lg text-orange">{kicker}</p>
          <DisplayHeading enter={1} as="h1" id="page-hero-title" size="menuHero" className="mt-9 text-cream">
            {title}
          </DisplayHeading>
          <p data-enter="2" className={clsx('m-0 mt-8 text-lead text-latte', introClassName)}>{intro}</p>
        </Container>
      </section>
    </HeroBand>
  )
}
