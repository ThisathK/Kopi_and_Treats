import clsx from 'clsx'
import { MapPinIcon } from '@/components/icons'
import { Button } from '@/components/ui/Button'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import type { Branch } from '@/types/content'

const themes = {
  latte: { card: 'bg-latte text-espresso', well: 'bg-latte-deep', accent: 'text-bean-600', outline: 'outline-dark' },
  espresso: { card: 'bg-espresso text-cream', well: 'bg-roast', accent: 'text-latte', outline: 'outline-light' },
} as const

/** About-page branch card: badge on the photo, number, name, tagline, address and hours. */
export function AboutBranchCard({ branch, index }: { branch: Branch; index: number }) {
  const theme = themes[branch.theme]
  return (
    <article className={clsx('flex min-w-0 flex-[1_1_400px] flex-col gap-[18px] rounded-section p-4', theme.card)}>
      <div className="relative">
        <PhotoFrame
          image={branch.image}
          placeholder={branch.photoLabel}
          placeholderStyle="tag"
          className={clsx('h-[220px] rounded-photo-lg sm:h-[260px]', theme.well)}
        />
        <span className="absolute top-4 left-4 rounded-pill bg-orange px-3.5 py-1.5 text-xs font-extrabold tracking-button text-espresso uppercase">
          {branch.badge}
        </span>
      </div>
      <div className="flex flex-col gap-3 px-3 pb-3">
        <span className={clsx('font-display text-xl', theme.accent)}>{String(index + 1).padStart(2, '0')}</span>
        <DisplayHeading as="h3" size="branchLg">
          {branch.name}
        </DisplayHeading>
        <p className={clsx('m-0 font-script text-xl', theme.accent)}>{branch.tagline}</p>
        <p className="m-0 flex items-start gap-2.5 text-body">
          <MapPinIcon size={18} className="mt-[3px] shrink-0" />
          <span>
            {branch.address}, {branch.city}
            <br />
            {branch.hours}
          </span>
        </p>
        <div className="mt-1 flex flex-wrap gap-3">
          <Button href={branch.directionsHref} variant="primary" size="md">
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
