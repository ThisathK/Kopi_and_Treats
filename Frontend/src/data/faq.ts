import { site } from '@/data/site'
import type { FaqItem } from '@/types/content'

export const faqHeading = {
  eyebrow: 'FAQ',
  title: 'Good to know',
  tagline: 'the questions we hear most',
}

/** Home page FAQ. Answers only state what the site already says elsewhere; add more as they come up. */
export const faqItems: FaqItem[] = [
  {
    id: 'hours',
    question: 'Where are you, and when are you open?',
    answer: 'We have two branches near Galle, and the hours differ between them:',
    showBranchHours: true,
    link: { label: 'Get directions', href: '/#branches' },
  },
  {
    id: 'order-online',
    question: 'Can I order food online?',
    answer:
      'Yes, for delivery through PickMe Food or Uber Eats. Just choose your nearest branch in the app. Ordering directly on our website isn’t available yet.',
    link: { label: 'Order online', href: '/#order' },
  },
  {
    id: 'gatherings',
    question: 'Do you host birthdays and gatherings?',
    answer: `We’d love to. Birthdays, office mornings, study sessions: tell us the date, time and how many are coming, and we’ll put together kopi and treats to share, from ${site.gatheringsPrice.replace(/\s*onwards$/i, '')} onwards.`,
    link: { label: 'Plan a gathering', href: '/#events' },
  },
  {
    id: 'milk',
    question: 'Do you have dairy-free milk?',
    answer: 'Yes. Ask our team to swap almond, coconut, oat or soya milk into your drink.',
    link: { label: 'See the menu', href: '/menu#milk-options' },
  },
  {
    id: 'contact',
    question: 'How can I get in touch?',
    answer: `Message or call us on WhatsApp at ${site.whatsapp.display}. Both branches share the same number.`,
    link: { label: 'Contact us', href: '/#contact' },
  },
]
