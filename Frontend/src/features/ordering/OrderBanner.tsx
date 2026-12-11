import clsx from 'clsx'
import { ArrowUpRightIcon, BagIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { deliveryPlatforms, orderBanner } from '@/data/ordering'
import { useOrderDialog } from '@/features/ordering/orderDialogContext'
import type { DeliveryPlatformId } from '@/types/content'

const platformStyles: Record<DeliveryPlatformId, string> = {
  pickme: 'bg-orange text-espresso shadow-[0_5px_0_var(--color-espresso-deep)] hover:bg-orange-soft',
  uberEats: 'bg-espresso text-cream shadow-[0_5px_0_var(--color-espresso-deep)] hover:bg-roast',
}

/** "Order online": latte banner with one button per delivery app. Each opens the branch picker. */
export function OrderBanner() {
  const openOrderDialog = useOrderDialog()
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
        {deliveryPlatforms.map((platform) => (
          <button
            key={platform.id}
            type="button"
            aria-haspopup="dialog"
            onClick={() => openOrderDialog(platform.id)}
            className={clsx(
              'flex min-h-[60px] flex-[1_1_260px] cursor-pointer items-center gap-3 rounded-[18px] border-0 px-6 text-[17px] font-extrabold lg:w-[316px] lg:flex-none',
              'transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-px active:translate-y-1 active:shadow-none',
              platformStyles[platform.id],
            )}
          >
            <BagIcon size={20} className="shrink-0" />
            <span className="flex-1 text-left">{platform.cta}</span>
            <ArrowUpRightIcon size={18} className="shrink-0" />
          </button>
        ))}
      </div>
    </section>
  )
}
