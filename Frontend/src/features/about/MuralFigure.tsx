import { images } from '@/data/images'
import { muralCaption } from '@/data/about'

/** Full-bleed family mural (transparent V cut-out sits on the page background) with a script caption. */
export function MuralFigure() {
  const mural = images.familyMural
  return (
    <figure data-reveal className="m-0">
      <img
        src={mural.src}
        alt={mural.alt}
        width={mural.width}
        height={mural.height}
        className="block h-auto w-full"
      />
      <figcaption className="mx-auto mt-[18px] max-w-[520px] px-4 text-center font-script text-lg text-bean-600">
        {muralCaption}
      </figcaption>
    </figure>
  )
}
