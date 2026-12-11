import { ArrowUpRightIcon, WhatsAppIcon } from '@/components/icons'
import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { contactSection, whatsappMessages } from '@/data/contact'
import { whatsappUrl } from '@/lib/whatsapp'

/** "Say hello": small contact panel with a WhatsApp chat button and the phone number. */
export function ContactSection() {
  return (
    <section
      data-reveal
      id="contact"
      aria-labelledby="contact-title"
      className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-section border-2 border-latte-deep bg-cream-soft px-[clamp(20px,4vw,40px)] py-[clamp(24px,4vw,36px)]"
    >
      <div className="flex max-w-[480px] min-w-0 flex-col gap-2">
        <Eyebrow className="self-start">{contactSection.eyebrow}</Eyebrow>
        <DisplayHeading id="contact-title" size="branchLg">
          {contactSection.title}
        </DisplayHeading>
        <p className="m-0 font-script text-tagline-sm text-caramel">{contactSection.tagline}</p>
        <p className="m-0 text-body text-cocoa">{contactSection.body}</p>
      </div>

      <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:items-end">
        <a
          href={whatsappUrl(whatsappMessages.hello)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-pill bg-whatsapp px-7 text-button font-extrabold tracking-button text-espresso uppercase no-underline shadow-[0_5px_0_var(--color-espresso)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px active:translate-y-1 active:shadow-none sm:w-auto"
        >
          <WhatsAppIcon size={22} />
          {contactSection.cta}
          <ArrowUpRightIcon size={16} />
        </a>
        <p className="m-0 text-sm text-cocoa">
          {contactSection.callLabel}{' '}
          <a href={contactSection.phoneHref} className="font-bold text-espresso underline underline-offset-2 hover:text-caramel">
            {contactSection.phone}
          </a>
        </p>
      </div>
    </section>
  )
}
