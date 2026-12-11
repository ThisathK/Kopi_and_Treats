import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartLink } from '@/components/ui/SmartLink'
import { branches } from '@/data/branches'
import { faqHeading, faqItems } from '@/data/faq'

/**
 * "Good to know": FAQ accordion built on native <details>/<summary>, so it works with the
 * keyboard and screen readers without any script. Several answers can be open at once.
 */
export function FaqSection() {
  return (
    // Latte panel (with cream questions) sets it apart from the gallery above and the dark reviews banner below
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mt-6 mb-12 flex flex-col items-center gap-7 rounded-section bg-latte px-4 py-12 sm:px-8 sm:py-16"
    >
      <SectionHeading id="faq-title" {...faqHeading} />
      <ul className="m-0 flex w-full max-w-[860px] list-none flex-col gap-3 p-0">
        {faqItems.map((item) => (
          <li key={item.id} data-reveal>
            <details className="group rounded-card bg-cream-soft transition-[background-color,box-shadow] open:bg-white open:shadow-[0_2px_8px_rgb(52_26_14/0.1)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 text-lg leading-snug font-bold text-espresso sm:px-7 [&::-webkit-details-marker]:hidden">
                {item.question}
                {/* Plus that turns into a cross when open */}
                <span
                  aria-hidden="true"
                  className="relative size-9 shrink-0 rounded-pill bg-espresso text-cream transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  <span className="absolute top-1/2 left-1/2 h-0.5 w-3.5 -translate-1/2 rounded-pill bg-current" />
                  <span className="absolute top-1/2 left-1/2 h-3.5 w-0.5 -translate-1/2 rounded-pill bg-current" />
                </span>
              </summary>

              <div className="flex flex-col gap-3 px-6 pb-6 text-body text-cocoa sm:px-7">
                <p className="m-0 max-w-[680px]">{item.answer}</p>
                {item.showBranchHours && (
                  <ul className="m-0 flex list-none flex-col gap-2 p-0">
                    {branches.map((branch) => (
                      <li key={branch.id} className="flex flex-col rounded-[14px] bg-cream-soft px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3">
                        <span className="font-display text-xl leading-none text-espresso uppercase">{branch.name}</span>
                        <span className="text-sm">{branch.address}</span>
                        <span className="text-xs font-bold tracking-tag text-espresso uppercase sm:ml-auto">{branch.hours}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.link && (
                  <SmartLink
                    href={item.link.href}
                    className="self-start text-sm font-bold text-espresso underline underline-offset-2 hover:text-caramel"
                  >
                    {item.link.label} →
                  </SmartLink>
                )}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  )
}
