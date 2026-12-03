// app/characters/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCharacter, getBattlesForCharacter } from '@/lib/cosmic'
import { getMetafieldValue, colorFromSignature, toPlainText } from '@/lib/utils'
import BattleCard from '@/components/BattleCard'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const character = await getCharacter(slug)
  if (!character) return { title: 'Character not found' }
  return {
    title: `${character.title} — Show Sonic Hedgehog`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: character.id, object_type: 'characters' }),
    },
  }
}

export default async function CharacterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const character = await getCharacter(slug)
  if (!character) notFound()

  const battles = await getBattlesForCharacter(character.id)
  const m = character.metadata
  const color = colorFromSignature(getMetafieldValue(m?.signature_color))

  const stats: { label: string; value: string }[] = [
    { label: 'Franchise', value: getMetafieldValue(m?.franchise) },
    { label: 'Power-Up Form', value: getMetafieldValue(m?.power_up_form) },
    { label: 'Signature Move', value: getMetafieldValue(m?.signature_move) },
    { label: 'Signature Color', value: getMetafieldValue(m?.signature_color) },
  ].filter((s) => s.value !== '')

  return (
    <div className="halftone">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Link href="/characters" className="text-sm font-bold uppercase tracking-widest text-sonic-yellow hover:underline">
          ← All characters
        </Link>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div
            className="relative overflow-hidden rounded-2xl border-4 border-black shadow-comic"
            style={{ backgroundColor: color }}
          >
            <div className="speed-lines absolute inset-0 opacity-30" />
            {m?.portrait?.imgix_url ? (
              <img
                src={`${m.portrait.imgix_url}?w=1200&h=1400&fit=crop&auto=format,compress`}
                alt={character.title}
                className="relative aspect-[6/7] w-full object-cover"
              />
            ) : (
              <div className="relative flex aspect-[6/7] items-center justify-center font-display text-8xl">
                {character.title.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h1 className="comic-title text-6xl leading-none sm:text-7xl">{character.title}</h1>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border-4 border-black bg-white p-4 text-sonic-ink shadow-comic-sm">
                  <p className="text-xs font-bold uppercase tracking-widest text-sonic-red">{stat.label}</p>
                  <p className="mt-1 font-display text-2xl">{stat.value}</p>
                </div>
              ))}
            </div>
            {m?.bio && (
              <p className="mt-8 whitespace-pre-line text-lg leading-relaxed text-blue-100">
                {toPlainText(getMetafieldValue(m.bio))}
              </p>
            )}
          </div>
        </div>

        {battles.length > 0 && (
          <section className="mt-16">
            <h2 className="comic-title mb-8 text-4xl text-sonic-yellow">Battle History</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {battles.map((battle) => (
                <BattleCard key={battle.id} battle={battle} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}