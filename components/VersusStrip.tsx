import { Fragment } from 'react'
import Link from 'next/link'
import type { Character } from '@/types'
import { getMetafieldValue, colorFromSignature } from '@/lib/utils'

interface VersusStripProps {
  combatants: Character[]
  winnerId?: string
  size?: 'sm' | 'lg'
}

export default function VersusStrip({ combatants, winnerId, size = 'lg' }: VersusStripProps) {
  if (!combatants || combatants.length === 0) return null
  const avatar = size === 'lg' ? 'h-24 w-24 sm:h-32 sm:w-32' : 'h-16 w-16'

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
      {combatants.map((c, i) => {
        const color = colorFromSignature(getMetafieldValue(c.metadata?.signature_color))
        const isWinner = winnerId === c.id
        return (
          <Fragment key={c.id}>
            {i > 0 && (
              <span className="comic-title animate-pop text-4xl text-sonic-yellow sm:text-6xl">VS</span>
            )}
            <Link href={`/characters/${c.slug}`} className="group flex flex-col items-center gap-2">
              <span
                className={`relative block overflow-hidden rounded-full border-4 border-black shadow-comic-sm transition-transform group-hover:scale-105 ${avatar}`}
                style={{ backgroundColor: color }}
              >
                {c.metadata?.portrait?.imgix_url ? (
                  <img
                    src={`${c.metadata.portrait.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={c.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full items-center justify-center font-display text-4xl">
                    {c.title.charAt(0)}
                  </span>
                )}
              </span>
              <span className="font-display text-xl">{c.title}</span>
              {isWinner && <span className="skew-tag bg-sonic-yellow text-sonic-ink">🏆 Winner</span>}
            </Link>
          </Fragment>
        )
      })}
    </div>
  )
}