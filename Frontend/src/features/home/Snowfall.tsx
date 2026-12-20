import { useSyncExternalStore, type CSSProperties } from 'react'
import { snowfall } from '@/data/seasonal'

const endsAt = Date.parse(snowfall.endsAt)
const subscribe = () => () => {}
const isSnowing = () => Date.now() < endsAt

/** Random-looking but fixed value from 0 to 1 for a flake; each `seed` gives an unrelated set. */
const scatter = (i: number, seed: number) => {
  const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const flakes = Array.from({ length: 40 }, (_, i) => {
  const size = 8 + scatter(i, 1) * 14
  const duration = 11 + scatter(i, 2) * 11
  return {
    id: i,
    style: {
      // Golden-ratio steps spread the flakes evenly across the width
      left: `${((i * 0.618) % 1) * 100}%`,
      width: size,
      height: size,
      opacity: 0.6 + scatter(i, 3) * 0.4,
      animationDuration: `${duration}s`,
      // Negative: each flake starts part-way down, so the snow is already falling on load
      animationDelay: `${-scatter(i, 4) * duration}s`,
      '--snow-drift': `${(scatter(i, 5) - 0.5) * 160}px`,
    } as CSSProperties,
  }
})

/**
 * Seasonal snow over the home page. Decorative: ignores clicks, hidden from assistive tech and
 * switched off for reduced motion. The date is checked in the browser (never in the prerendered
 * HTML), so it ends on time without a redeploy. Phones show half the flakes.
 */
export function Snowfall() {
  const snowing = useSyncExternalStore(subscribe, isSnowing, () => false)
  if (!snowing) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden">
      {flakes.map((flake) => (
        <svg
          key={flake.id}
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={flake.style}
          className="snowflake absolute top-0 max-sm:even:hidden"
        >
          <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 3 3-3M9 20.5l3-3 3 3" />
        </svg>
      ))}
    </div>
  )
}
