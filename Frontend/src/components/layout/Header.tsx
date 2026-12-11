import { Link } from 'react-router'
import clsx from 'clsx'
import { Container } from '@/components/layout/Container'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { homeNav } from '@/data/navigation'
import { useOrderDialog } from '@/features/ordering/orderDialogContext'
import type { NavLink } from '@/types/content'

type Props = { links?: NavLink[] }

/** Sits inside HeroBand so the band's background and beans run behind it. */
export function Header({ links = homeNav }: Props) {
  const openOrderDialog = useOrderDialog()
  return (
    <header className="relative z-10">
      <Container size="wide" className="flex items-center justify-between gap-4 py-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-[22px]">
        {/* Five links only fit the 1024px column at 13px with tighter tracking; the design's 14px / .12em returns at xl */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="m-0 flex list-none flex-wrap gap-x-3.5 gap-y-2 p-0 text-[13px] font-semibold uppercase tracking-header-cta xl:gap-x-7 xl:text-sm xl:tracking-nav">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={link.current ? 'page' : undefined}
                  className={clsx(
                    'no-underline transition-colors hover:text-orange',
                    link.current ? 'text-orange' : 'text-cream',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/#top" aria-label="Kopi & Treats home" className="block leading-none lg:justify-self-center">
          <Logo className="h-12 lg:h-[60px]" />
        </Link>

        <div className="hidden justify-self-end lg:block">
          <Button onClick={() => openOrderDialog('ahead')} opensDialog variant="outline-light" size="header">
            Order ahead
          </Button>
        </div>

        <MobileMenu links={links} />
      </Container>
    </header>
  )
}
