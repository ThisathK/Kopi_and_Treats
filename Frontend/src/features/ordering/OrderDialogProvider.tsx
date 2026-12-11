import { useCallback, useState, type ReactNode } from 'react'
import { OrderDialog } from '@/features/ordering/OrderDialog'
import { OrderDialogContext, type OrderDialogView } from '@/features/ordering/orderDialogContext'

type State = { view: OrderDialogView; fromAhead: boolean } | null

/** Provides useOrderDialog() to the whole site and renders the single shared order dialog. */
export function OrderDialogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(null)
  const open = useCallback((view: OrderDialogView = 'any') => setState({ view, fromAhead: false }), [])
  const close = useCallback(() => setState(null), [])

  return (
    <OrderDialogContext value={open}>
      {children}
      <OrderDialog
        open={state !== null}
        view={state?.view ?? 'any'}
        onNavigate={(view) => setState({ view, fromAhead: true })}
        onBack={state?.fromAhead ? () => setState({ view: 'ahead', fromAhead: false }) : undefined}
        onClose={close}
      />
    </OrderDialogContext>
  )
}
