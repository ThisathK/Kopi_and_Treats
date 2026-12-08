import { useCallback, useState, type ReactNode } from 'react'
import { OrderDialog } from '@/features/ordering/OrderDialog'
import { OrderDialogContext } from '@/features/ordering/orderDialogContext'
import type { DeliveryPlatformId } from '@/types/content'

/** State: closed (null), open for any app ('any'), or open for one app. */
type DialogState = null | 'any' | DeliveryPlatformId

/** Provides useOrderDialog() to the page and renders the single shared branch picker. */
export function OrderDialogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DialogState>(null)
  const open = useCallback((platform?: DeliveryPlatformId) => setState(platform ?? 'any'), [])
  const close = useCallback(() => setState(null), [])

  return (
    <OrderDialogContext value={open}>
      {children}
      <OrderDialog open={state !== null} platformId={state === 'any' ? undefined : (state ?? undefined)} onClose={close} />
    </OrderDialogContext>
  )
}
