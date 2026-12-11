import clsx from 'clsx'
import { Button } from '@/components/ui/Button'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { BranchMap } from '@/features/branches/BranchMap'
import { directionsUrl } from '@/lib/maps'
import type { Branch } from '@/types/content'

const themes = {
  latte: { card: 'bg-latte text-espresso', well: 'bg-latte-deep', accent: 'text-bean-600', outline: 'outline-dark' },
  espresso: { card: 'bg-espresso text-cream', well: 'bg-roast', accent: 'text-latte', outline: 'outline-light' },
} as const

/** About-page branch card: map, badge, name, tagline, address and hours. */
export function AboutBranchCard({ branch }: { branch: Branch }) {
  const theme = themes[branch.theme]
  return (
    <article data-reveal className={clsx('flex min-w-0 flex-[1_1_400px] flex-col gap-[18px] rounded-section p-4', theme.card)}>
      <BranchMap branch={branch} wellClassName={theme.well} className="h-[220px] rounded-photo-lg sm:h-[260px]" />
      <div className="flex flex-col gap-3 px-3 pb-3">
        {/* The badge sat on the photo in the design; on a map it would cover Google's top-left place card */}
        <span className="self-start rounded-pill bg-orange px-3.5 py-1.5 text-xs font-extrabold tracking-button text-espresso uppercase">
          {branch.badge}
        </span>
        <DisplayHeading as="h3" size="branchLg">
          {branch.name}
        </DisplayHeading>
        <p className={clsx('m-0 font-script text-xl', theme.accent)}>{branch.tagline}</p>
        <p className="m-0 text-body">
          {branch.address}, {branch.city}
          <br />
          {branch.hours}
        </p>
        <div className="mt-1 flex flex-wrap gap-3">
          <Button href={directionsUrl(branch)} variant="primary" size="md">
            Get directions
          </Button>
          <Button href={branch.phoneHref} variant={theme.outline} size="md">
            Call us
          </Button>
        </div>
      </div>
    </article>
  )
}
