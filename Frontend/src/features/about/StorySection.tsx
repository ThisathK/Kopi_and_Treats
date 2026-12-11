import { DisplayHeading } from '@/components/ui/DisplayHeading'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { story } from '@/data/about'

/** "It started with a small idea": heading column beside the long-form story. */
export function StorySection() {
  return (
    <section aria-labelledby="story-title" className="flex flex-wrap items-start gap-12">
      <div data-reveal className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
        <Eyebrow className="self-start">{story.eyebrow}</Eyebrow>
        <DisplayHeading id="story-title" size="section" className="leading-[1.05]">
          {story.title}
        </DisplayHeading>
        <p className="m-0 font-script text-tagline-sm text-caramel">{story.tagline}</p>
      </div>
      <div data-reveal className="flex min-w-0 flex-[1.2_1_440px] flex-col gap-[18px] text-story text-cocoa-dark">
        <h3 className="m-0 text-xl leading-[1.4] font-bold text-espresso">{story.lead}</h3>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="m-0">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}
