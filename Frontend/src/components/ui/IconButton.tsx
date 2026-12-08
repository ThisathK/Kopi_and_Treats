import type { ReactNode } from 'react'
import clsx from 'clsx'
import { SmartLink } from '@/components/ui/SmartLink'

type Tone = 'default' | 'facebook'

type Props = { href: string; label: string; tone?: Tone; children: ReactNode }

/** Hover fill per tone */
const tones: Record<Tone, string> = {
  default: 'hover:bg-espresso hover:text-cream',
  facebook: 'hover:border-facebook hover:bg-facebook hover:text-white',
}

/** 50px circular outline button for social links. */
export function IconButton({ href, label, tone = 'default', children }: Props) {
  return (
    <SmartLink
      href={href}
      aria-label={label}
      className={clsx(
        'inline-flex size-[50px] items-center justify-center rounded-pill border-2 border-espresso text-espresso transition-colors duration-200',
        tones[tone],
      )}
    >
      {children}
    </SmartLink>
  )
}
