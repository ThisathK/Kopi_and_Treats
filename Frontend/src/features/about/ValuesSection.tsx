import clsx from 'clsx'
import { CupIcon, HeartIcon, HomeIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { values } from '@/data/about'
import type { AboutValue } from '@/types/content'

const icons = { home: HomeIcon, heart: HeartIcon, cup: CupIcon } as const

const themes: Record<AboutValue['theme'], { card: string; badge: string }> = {
  espresso: { card: 'bg-espresso text-cream', badge: 'bg-orange' },
  latte: { card: 'bg-latte text-espresso', badge: 'bg-cream-soft' },
  sky: { card: 'bg-sky-pale text-espresso', badge: 'bg-cream-soft' },
}

/** Three "what we believe" cards. */
export function ValuesSection() {
  return (
    <section aria-label="What we believe" className="mt-14 flex flex-wrap gap-6">
      {values.map((value) => {
        const Icon = icons[value.icon]
        const theme = themes[value.theme]
        return (
          <article
            key={value.title}
            data-reveal
            className={clsx('flex min-w-0 flex-[1_1_300px] flex-col gap-3.5 rounded-section px-7 py-8', theme.card)}
          >
            <span className={clsx('flex size-14 items-center justify-center rounded-pill text-espresso', theme.badge)}>
              <Icon size={26} />
            </span>
            <DisplayHeading as="h3" size="card" className="mt-1.5 leading-[1.08]">
              {value.title}
            </DisplayHeading>
            <p className="m-0 font-script text-xl opacity-90">{value.tagline}</p>
            <p className="m-0 text-base leading-[1.65]">{value.body}</p>
          </article>
        )
      })}
    </section>
  )
}
