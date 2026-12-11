import { DisplayHeading } from '@/components/ui/DisplayHeading'
import type { MilkOptionsBand } from '@/types/content'

/** "Make it your way": sky band listing the plant-based milk swaps as round illustrations. */
export function MilkOptions({ band }: { band: MilkOptionsBand }) {
  const titleId = `${band.id}-title`
  return (
    <section
      data-reveal
      id={band.id}
      aria-labelledby={titleId}
      className="flex flex-wrap items-center justify-between gap-x-10 gap-y-8 rounded-section bg-sky-pale p-[clamp(22px,3.4vw,40px)] text-espresso"
    >
      <div className="flex max-w-[400px] flex-col gap-3">
        <span className="text-label font-bold uppercase tracking-label-wide opacity-85">{band.kicker}</span>
        <DisplayHeading id={titleId} size="category">
          {band.title}
        </DisplayHeading>
        <p className="m-0 font-script text-tagline-xs text-sky-ink">{band.tagline}</p>
        <p className="m-0 text-sm leading-relaxed">{band.body}</p>
      </div>

      <ul className="m-0 grid w-full list-none grid-cols-2 gap-x-8 gap-y-6 p-0 sm:w-auto sm:grid-cols-4 lg:gap-x-12">
        {band.options.map((option) => (
          <li key={option.name} className="flex flex-col items-center gap-3">
            <img
              src={option.image.src}
              alt=""
              width={option.image.width}
              height={option.image.height}
              loading="lazy"
              decoding="async"
              className="size-[clamp(104px,10vw,132px)] rounded-pill border-4 border-white object-cover shadow-[0_6px_16px_rgb(11_110_153/0.18)]"
            />
            <span className="text-sm font-bold">{option.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
