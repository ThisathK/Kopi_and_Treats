import { createContext, useContext } from 'react'
import type { DeliveryPlatformId } from '@/types/content'

/**
 * What the order dialog shows:
 * - 'ahead': the "Order ahead" chooser (food → delivery apps; events → gathering form; other → WhatsApp)
 * - 'gathering': the "Plan a gathering" form, which opens WhatsApp with the details
 * - 'any': the branch picker with both apps per branch
 * - a platform id: the branch picker for that one app
 */
export type OrderDialogView = 'ahead' | 'gathering' | 'any' | DeliveryPlatformId

export type OpenOrderDialog = (view?: OrderDialogView) => void

export const OrderDialogContext = createContext<OpenOrderDialog | null>(null)

/** Returns open(view = 'any'). Works anywhere inside SiteLayout. */
export function useOrderDialog(): OpenOrderDialog {
  const open = useContext(OrderDialogContext)
  if (!open) throw new Error('useOrderDialog must be used inside <OrderDialogProvider>')
  return open
}
