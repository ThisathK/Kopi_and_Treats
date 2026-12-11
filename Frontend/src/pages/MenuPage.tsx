import clsx from 'clsx'
import { Container } from '@/components/layout/Container'
import { PageHero } from '@/components/layout/PageHero'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { menuSectionGroups } from '@/data/menuPage'
import { menuPageNav } from '@/data/navigation'
import { MenuCategoryNav } from '@/features/menu-page/MenuCategoryNav'
import { MenuGroup } from '@/features/menu-page/MenuGroup'
import { useOrderDialog } from '@/features/ordering/orderDialogContext'

export function MenuPage() {
  const openOrderDialog = useOrderDialog()
  const lastIndex = menuSectionGroups.length - 1
  return (
    <>
      <title>Menu — Kopi &amp; Treats</title>
      <PageHero
        links={menuPageNav}
        kicker="brewed, shaken and baked with love"
        title="Our menu"
        intro="From your first espresso of the day to a slice of something sweet — here is everything we pour and bake."
      />
      <main id="main">
        {menuSectionGroups.map((group, i) => {
          const content = (
            <Container className={clsx('flex flex-col gap-7', !group.band && i > 0 && 'pt-[72px]')}>
              {i === 0 && <MenuCategoryNav />}
              <MenuGroup group={group} className={i === 0 ? 'pt-6' : undefined} />
              {i === lastIndex && (
                <div className="mt-6">
                  <CtaBanner
                    id="menu-cta"
                    title="Hungry yet?"
                    tagline="come say hi at either of our branches"
                    primary={{ label: 'Order ahead →', onClick: () => openOrderDialog('ahead') }}
                    secondary={{ label: 'Find a branch', href: '/#branches' }}
                  />
                </div>
              )}
            </Container>
          )
          return group.band ? (
            <div key={group.id} className="mt-[72px] bg-latte pt-16 pb-20">
              {content}
            </div>
          ) : (
            <div key={group.id}>{content}</div>
          )
        })}
      </main>
    </>
  )
}
