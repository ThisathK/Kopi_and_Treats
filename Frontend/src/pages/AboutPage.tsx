import { Container } from '@/components/layout/Container'
import { PageHero } from '@/components/layout/PageHero'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { aboutBranchesHeading, aboutCta, aboutHero } from '@/data/about'
import { branches } from '@/data/branches'
import { aboutPageNav } from '@/data/navigation'
import { AboutBranchCard } from '@/features/about/AboutBranchCard'
import { MuralFigure } from '@/features/about/MuralFigure'
import { PromiseBand } from '@/features/about/PromiseBand'
import { StorySection } from '@/features/about/StorySection'
import { ValuesSection } from '@/features/about/ValuesSection'

export function AboutPage() {
  return (
    <>
      <title>About us — Kopi &amp; Treats</title>
      <PageHero
        links={aboutPageNav}
        kicker={aboutHero.kicker}
        title={aboutHero.title}
        intro={aboutHero.intro}
        introClassName="max-w-[560px]"
        bottomClassName="pb-[72px]"
      />
      <main id="main">
        <MuralFigure />

        <Container className="flex flex-col gap-7 pt-[88px]">
          <StorySection />
          <ValuesSection />
        </Container>

        <PromiseBand />

        <Container className="flex flex-col gap-7 pt-24">
          <section id="branches" aria-labelledby="about-branches-title" className="flex flex-col gap-7">
            <SectionHeading
              id="about-branches-title"
              eyebrow={aboutBranchesHeading.eyebrow}
              title={aboutBranchesHeading.title}
              tagline={aboutBranchesHeading.tagline}
              spacing="loose"
            />
            <div className="flex flex-wrap gap-6">
              {branches.map((branch, i) => (
                <AboutBranchCard key={branch.id} branch={branch} index={i} />
              ))}
            </div>
          </section>

          <div className="mt-8">
            <CtaBanner
              id="about-cta"
              title={aboutCta.title}
              tagline={aboutCta.tagline}
              primary={{ label: 'See the menu →', href: '/menu' }}
              secondary={{ label: 'Find a branch', href: '/about#branches' }}
              textGapClassName="gap-2.5"
            />
          </div>
        </Container>
      </main>
    </>
  )
}
