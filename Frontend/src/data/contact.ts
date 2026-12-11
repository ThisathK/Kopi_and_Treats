import { site } from '@/data/site'

/**
 * Messages pre-typed into WhatsApp. The customer fills in the blanks before sending.
 * Gatherings use a form instead (gatheringForm below), so their message arrives filled in.
 * Food orders don't go through WhatsApp: they go to PickMe Food / Uber Eats (data/ordering.ts).
 */
export const whatsappMessages = {
  other: [
    'Hi Kopi & Treats! I have a request.',
    '',
    'What I need: ',
    'Branch (Galle / Dalawella): ',
    '',
    'Thank you!',
  ].join('\n'),
  hello: 'Hi Kopi & Treats! ',
}

export const contactSection = {
  eyebrow: 'Contact',
  title: 'Say hello',
  tagline: 'questions, requests or just a hello',
  body: 'Message us on WhatsApp and the family will get back to you. Both branches share one number.',
  cta: 'Chat on WhatsApp',
  callLabel: 'Or call',
  phone: site.whatsapp.display,
  phoneHref: `tel:+${site.whatsapp.number}`,
}

export type GatheringDetails = {
  occasion: string
  /** yyyy-mm-dd, from <input type="date"> */
  date: string
  /** HH:mm, from <input type="time"> */
  time: string
  people: number
  branch: string
  notes: string
}

/** "Plan a gathering" form in the order dialog. Submitting opens WhatsApp with gatheringMessage(). */
export const gatheringForm = {
  title: 'Plan a gathering',
  tagline: 'tell us a little about it',
  occasions: ['Birthday', 'Office meeting', 'Study session', 'Family get-together', 'Celebration'],
  otherOccasion: 'Something else',
  labels: {
    occasion: 'Occasion',
    otherOccasion: 'What’s the occasion?',
    date: 'Date',
    time: 'Time',
    people: 'Number of people',
    branch: 'Branch',
    notes: 'Anything else? (optional)',
  },
  placeholders: {
    otherOccasion: 'e.g. Book club',
    notes: 'Food and drinks you have in mind, dietary needs, budget…',
  },
  minPeople: 2,
  maxPeople: 200,
  submit: 'Continue to WhatsApp',
  note: 'WhatsApp opens with these details ready to send. Nothing is booked until we reply.',
}

const longDate = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const shortTime = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

export function gatheringMessage(d: GatheringDetails): string {
  const [year, month, day] = d.date.split('-').map(Number)
  const [hours, minutes] = d.time.split(':').map(Number)
  const lines = [
    'Hi Kopi & Treats! I would like to plan a gathering.',
    '',
    `Occasion: ${d.occasion}`,
    `Date: ${longDate.format(new Date(year, month - 1, day))}`,
    `Time: ${shortTime.format(new Date(2000, 0, 1, hours, minutes))}`,
    `Number of people: ${d.people}`,
    `Branch: ${d.branch}`,
  ]
  if (d.notes.trim()) lines.push(`Notes: ${d.notes.trim()}`)
  lines.push('', 'Thank you!')
  return lines.join('\n')
}
