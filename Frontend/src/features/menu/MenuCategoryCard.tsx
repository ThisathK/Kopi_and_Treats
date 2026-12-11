import clsx from 'clsx'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import { SmartLink } from '@/components/ui/SmartLink'
import { useOrderDialog } from '@/features/ordering/orderDialogContext'
import type { CardTheme, MenuCategory } from '@/types/content'

const themes: Record<CardTheme, { card: string; subtitle: string; well: string }> = {
  espresso: { card: 'bg-espresso text-cream', subtitle: 'text-latte', well: 'bg-roast text-latte' },
  latte: { card: 'bg-latte text-espresso', subtitle: '', well: 'bg-latte-deep' },
  sky: { card: 'bg-sky text-espresso', subtitle: '', well: 'bg-sky-soft' },
  orange: { card: 'bg-orange text-espresso', subtitle: '', well: 'bg-orange-soft' },
}

/**
 * Title + photo link to the category on the menu page; "Order online" opens the branch picker.
 * They're siblings (a button can't sit inside a link), sharing the parent's subgrid rows.
 */
export function MenuCategoryCard({ category }: { category: MenuCategory }) {
  const theme = themes[category.theme]
  const openOrderDialog = useOrderDialog()
  return (
    <article
      data-reveal
      className={clsx(
        'row-span-3 grid grid-rows-subgrid rounded-card px-[18px] pt-[22px] pb-5 text-center',
        'transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift',
        theme.card,
      )}
    >
      <SmartLink href={category.href} className="row-span-2 grid grid-rows-subgrid text-inherit no-underline">
        <span className="flex flex-col items-center justify-center gap-1.5">
          <DisplayHeading as="h3" size="card">
            {category.title}
          </DisplayHeading>
          <span className={clsx('text-label font-bold uppercase tracking-label-wide', theme.subtitle)}>
            {category.subtitle}
          </span>
        </span>
        <PhotoFrame image={category.image} className={clsx('h-[230px] w-full rounded-photo', theme.well)} />
      </SmartLink>

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => openOrderDialog()}
        className="group inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 border-0 bg-transparent text-xs font-extrabold text-inherit uppercase tracking-nav"
      >
        Order online
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </button>
    </article>
  )
}
