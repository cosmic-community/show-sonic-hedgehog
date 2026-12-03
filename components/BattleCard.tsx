import Link from 'next/link'
import type { Battle } from '@/types'
import { getMetafieldValue, asCharacters, asCharacter } from '@/lib/utils'

export default function BattleCard({ battle }: { battle: Battle }) {
  const combatants = asCharacters(battle.metadata?.combatants)
  const winner = asCharacter(battle.metadata?.winner)
  const cover = battle.metadata?.cover_image

  return (
    <Link
      href={`/battles/${battle.slug}`}
      className="group block overflow-hidden rounded-2xl border-4 border-black bg-white text-sonic-ink shadow-comic transition-all duration-200 hover:-translate-y-1 hover:-rotate-1"
    >
      <div className="relative aspect-video overflow-hidden bg-sonic-blue">
        {cover?.imgix_url ? (
          <img
            src={`${cover.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={battle.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="speed-lines h-full w-full" />
        )}
        {winner && (
          <span className="skew-tag absolute left-3 top-3 bg-sonic-yellow text-sonic-ink">🏆 {winner.title}</span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-3xl leading-tight">{battle.title}</h3>
        {battle.metadata?.arena && (
          <p className="mt-1 text-sm font-bold uppercase tracking-wide text-sonic-red">
            📍 {getMetafieldValue(battle.metadata.arena)}
          </p>
        )}
        {combatants.length > 0 && (
          <p className="mt-3 font-semibold text-gray-700">
            {combatants.map((c) => c.title).join(' VS ')}
          </p>
        )}
      </div>
    </Link>
  )
}