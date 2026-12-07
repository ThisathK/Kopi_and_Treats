import clsx from 'clsx'
import { Button } from '@/components/ui/Button'
import { DisplayHeading } from '@/components/ui/DisplayHeading'

type Action = { label: string; href: string }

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
        <Button href={primary.href} variant="primary" size="xl" offsetShadow>
          {primary.label}
        </Button>
        <Button href={secondary.href} variant="outline-dark" size="xl">
          {secondary.label}
        </Button>
      </div>
    </section>
  )
}
