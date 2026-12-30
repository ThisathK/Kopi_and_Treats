import clsx from 'clsx'
import { ArrowUpRightIcon, BagIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { deliveryOptions, orderBanner } from '@/data/ordering'
import type { DeliveryPlatformId } from '@/types/content'

const platformStyles: Record<DeliveryPlatformId, string> = {
  pickme: 'bg-orange text-espresso shadow-[0_5px_0_var(--color-espresso-deep)] hover:bg-orange-soft',
  uberEats: 'bg-espresso text-cream shadow-[0_5px_0_var(--color-espresso-deep)] hover:bg-roast',
}

/** "Order online": latte banner with one link per branch, straight to its store on the delivery app it's on. */
export function OrderBanner() {
  return (
    <section
      data-reveal
      id="order"
      aria-labelledby="order-title"
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 rounded-section bg-latte px-[clamp(20px,4vw,32px)] py-[clamp(24px,4vw,32px)]"
    >
      <div className="flex max-w-[440px] flex-col gap-2">
        <DisplayHeading as="h2" id="order-title" size="branchLg">
          {orderBanner.title}
        </DisplayHeading>
        <p className="m-0 font-script text-tagline-sm text-bean-600">{orderBanner.tagline}</p>
      </div>

      <div className="flex w-full flex-wrap gap-3.5 lg:w-auto">
        {deliveryOptions.map(({ branch, platform, href }) => (
          <a
            key={`${branch.id}-${platform.id}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              'flex min-h-[72px] flex-[1_1_260px] items-center gap-3 rounded-[18px] px-6 py-3 text-[17px] no-underline font-extrabold lg:w-[316px] lg:flex-none',
              'transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-px active:translate-y-1 active:shadow-none',
              platformStyles[platform.id],
            )}
          >
            <BagIcon size={20} className="shrink-0" />
            <span className="flex flex-1 flex-col gap-0.5 text-left leading-tight">
              {platform.cta}
              <span className="text-sm font-semibold opacity-85">{branch.name} branch</span>
            </span>
            <ArrowUpRightIcon size={18} className="shrink-0" />
          </a>
        ))}
      </div>
    </section>
  )
}
