import Link from 'next/link'
import type { Character } from '@/types'
import { getMetafieldValue, colorFromSignature } from '@/lib/utils'

export default function CharacterCard({ character }: { character: Character }) {
  const m = character.metadata
  const color = colorFromSignature(getMetafieldValue(m?.signature_color))

  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group block overflow-hidden rounded-2xl border-4 border-black bg-white text-sonic-ink shadow-comic transition-all duration-200 hover:-translate-y-1 hover:rotate-1"
    >
      <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: color }}>
        <div className="speed-lines absolute inset-0 opacity-30" />
        {m?.portrait?.imgix_url ? (
          <img
            src={`${m.portrait.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={character.title}
            className="relative h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="relative flex h-full items-center justify-center font-display text-7xl text-white">
            {character.title.charAt(0)}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-2xl leading-tight">{character.title}</h3>
        {m?.franchise && (
          <p className="text-xs font-bold uppercase tracking-widest text-sonic-red">
            {getMetafieldValue(m.franchise)}
          </p>
        )}
        {m?.signature_move && (
          <p className="mt-2 text-sm text-gray-700">💥 {getMetafieldValue(m.signature_move)}</p>
        )}
      </div>
    </Link>
  )
}