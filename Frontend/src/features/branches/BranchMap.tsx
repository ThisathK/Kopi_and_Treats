import clsx from 'clsx'
import { MapPinIcon } from '@/components/icons'
import { mapEmbedUrl, mapSearchUrl } from '@/lib/maps'
import type { Branch } from '@/types/content'

type Props = {
  branch: Branch
  /** Background shown while the map loads, and behind the no-key fallback */
  wellClassName: string
  /** Size and radius (the frame sets neither) */
  className?: string
}

/**
 * Embedded Google Map of a branch (Maps Embed API). With no API key configured it renders a
 * tappable "View on Google Maps" panel instead, so the card never shows a broken frame.
 */
export function BranchMap({ branch, wellClassName, className }: Props) {
  const src = mapEmbedUrl(branch)
  const frame = clsx('block w-full overflow-hidden border-0', wellClassName, className)

  if (!src) {
    return (
      <a
        href={mapSearchUrl(branch)}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(frame, 'flex flex-col items-center justify-center gap-2 font-semibold no-underline hover:underline')}
      >
        <MapPinIcon size={28} />
        <span className="text-sm">View {branch.name} on Google Maps</span>
      </a>
    )
  }

  return (
    <iframe
      src={src}
      title={`Map showing Kopi & Treats ${branch.name}`}
      loading="lazy"
      allowFullScreen
      // Referrer-restricted keys need the page origin to be sent
      referrerPolicy="no-referrer-when-downgrade"
      className={frame}
    />
  )
}
