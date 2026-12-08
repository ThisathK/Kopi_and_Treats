import { createContext, useContext } from 'react'
import type { DeliveryPlatformId } from '@/types/content'

/** Open the branch picker. Pass a platform when the visitor already chose an app. */
export type OpenOrderDialog = (platform?: DeliveryPlatformId) => void

export const OrderDialogContext = createContext<OpenOrderDialog | null>(null)

export function useOrderDialog(): OpenOrderDialog {
  const open = useContext(OrderDialogContext)
  if (!open) throw new Error('useOrderDialog must be used inside <OrderDialogProvider>')
  return open
}
