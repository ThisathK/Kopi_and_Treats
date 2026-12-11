import clsx from 'clsx'
import { PencilIcon, StarIcon } from '@/components/icons'
import { CoffeeBean } from '@/components/illustrations/CoffeeBean'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { branches } from '@/data/branches'
import { reviewBanner } from '@/data/gallery'
import { reviewUrl } from '@/lib/maps'

/** Button colours, in branch order */
const buttonStyles = ['bg-orange hover:bg-orange-soft', 'bg-latte hover:bg-cream']

/** "Enjoyed your visit?": dark banner with one "leave a Google review" button per branch. */
export function ReviewBanner() {
  return (
    <section
      data-reveal
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative flex flex-wrap items-center justify-between gap-x-10 gap-y-8 overflow-hidden rounded-section bg-espresso px-6 py-10 text-cream sm:px-12 sm:py-12"
    >
      <CoffeeBean fill="var(--color-bean-700)" className="absolute -top-6 -right-8 w-[130px] rotate-[25deg]" />

      <div className="relative flex max-w-[460px] flex-col gap-3">
        <div className="flex gap-1.5 text-orange" role="img" aria-label="5 stars">
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon key={i} size={20} />
          ))}
        </div>
        <DisplayHeading as="h2" id="reviews-title" size="branchLg" className="text-cream">
          {reviewBanner.title}
        </DisplayHeading>
        <p className="m-0 font-script text-tagline-sm text-orange">{reviewBanner.tagline}</p>
        <p className="m-0 text-body text-latte">{reviewBanner.body}</p>
      </div>

      <div className="relative flex w-full flex-col gap-3 sm:w-[340px]">
        {branches.map((branch, i) => (
          <a
            key={branch.id}
            href={reviewUrl(branch)}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              'flex min-h-14 items-center justify-between gap-4 rounded-[14px] px-5 text-button font-extrabold tracking-button text-espresso uppercase no-underline',
              'shadow-[0_6px_16px_rgb(0_0_0/0.35)] transition-[background-color,transform] duration-200 hover:-translate-y-px',
              buttonStyles[i % buttonStyles.length],
            )}
          >
            Review {branch.name} branch
            <PencilIcon size={16} />
          </a>
        ))}
        <p className="m-0 text-xs text-latte">{reviewBanner.note}</p>
      </div>
    </section>
  )
}
