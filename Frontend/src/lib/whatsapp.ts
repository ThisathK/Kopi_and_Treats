import { site } from '@/data/site'

/** wa.me link to the café's WhatsApp Business chat, with an optional pre-typed message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
