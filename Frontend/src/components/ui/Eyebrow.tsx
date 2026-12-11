import clsx from 'clsx'

/** Outlined uppercase pill label above section headings ("On the menu").
 * The bottom margin adds breathing room above the title, on top of the parent's gap. */
export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={clsx(
        'mb-3 rounded-pill border-[1.5px] border-espresso px-3.5 py-[5px] text-label font-bold uppercase tracking-label',
        className,
      )}
    >
      {children}
    </span>
  )
}
