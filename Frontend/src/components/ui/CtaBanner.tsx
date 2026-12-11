import clsx from 'clsx'
import { Button } from '@/components/ui/Button'
import { DisplayHeading } from '@/components/ui/DisplayHeading'

/** A link, or a button that runs onClick (e.g. opens the order-ahead dialog) */
type Action = { label: string } & ({ href: string; onClick?: never } | { href?: never; onClick: () => void })

type Props = {
  id: string
  title: string
  tagline: string
  primary: Action
  secondary: Action
  /** Gap between title and tagline (6px on Menu, 10px on About) */
  textGapClassName?: string
}

/** Closing latte banner with two CTAs ("Hungry yet?", "Pull up a chair"). */
export function CtaBanner({ id, title, tagline, primary, secondary, textGapClassName = 'gap-1.5' }: Props) {
  const titleId = `${id}-title`
  return (
    <section
      data-reveal
      aria-labelledby={titleId}
      className="flex flex-wrap items-center justify-between gap-6 rounded-section bg-latte p-[clamp(28px,4vw,48px)] shadow-banner"
    >
      <div className={clsx('flex flex-col', textGapClassName)}>
        <DisplayHeading id={titleId} size="category">
          {title}
        </DisplayHeading>
        <p className="m-0 font-script text-tagline-xs text-bean-600">{tagline}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ActionButton action={primary} variant="primary" offsetShadow />
        <ActionButton action={secondary} variant="outline-dark" />
      </div>
    </section>
  )
}

function ActionButton({ action, variant, offsetShadow }: { action: Action; variant: 'primary' | 'outline-dark'; offsetShadow?: boolean }) {
  const common = { variant, size: 'xl', offsetShadow } as const
  return action.href !== undefined ? (
    <Button href={action.href} {...common}>
      {action.label}
    </Button>
  ) : (
    <Button onClick={action.onClick} opensDialog {...common}>
      {action.label}
    </Button>
  )
}
