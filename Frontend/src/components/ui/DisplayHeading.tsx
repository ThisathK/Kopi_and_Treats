import type { ReactNode, Ref } from 'react'
import clsx from 'clsx'

type Size = 'hero' | 'menuHero' | 'section' | 'category' | 'banner' | 'offers' | 'branch' | 'branchLg' | 'card'

const sizes: Record<Size, string> = {
  hero: 'text-hero',
  menuHero: 'text-menu-hero',
  section: 'text-section',
  category: 'text-category',
  banner: 'text-banner',
  offers: 'text-offers',
  branch: 'text-branch',
  branchLg: 'text-branch-lg',
  card: 'text-card',
}

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'span'
  size: Size
  id?: string
  /** For moving focus to the heading (with tabIndex={-1}) */
  ref?: Ref<HTMLHeadingElement>
  tabIndex?: number
  className?: string
  children: ReactNode
}

/** Brother display type — always uppercase. */
export function DisplayHeading({ as: Tag = 'h2', size, id, ref, tabIndex, className, children }: Props) {
  return (
    <Tag id={id} ref={ref} tabIndex={tabIndex} className={clsx('m-0 font-display font-bold uppercase', sizes[size], className)}>
      {children}
    </Tag>
  )
}
