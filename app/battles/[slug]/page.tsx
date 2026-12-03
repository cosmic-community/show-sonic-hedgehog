// app/battles/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getBattle, getScenesForBattle } from '@/lib/cosmic'
import { getMetafieldValue, asCharacters, asCharacter, toPlainText } from '@/lib/utils'
import VersusStrip from '@/components/VersusStrip'
import SceneViewer from '@/components/SceneViewer'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const battle = await getBattle(slug)
  if (!battle) return { title: 'Battle not found' }
  return {
    title: `${battle.title} — Show Sonic Hedgehog`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: battle.id, object_type: 'battles' }),
    },
  }
}

export default async function BattlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const battle = await getBattle(slug)
  if (!battle) notFound()

  const scenes = await getScenesForBattle(battle.id)
  const combatants = asCharacters(battle.metadata?.combatants)
  const winner = asCharacter(battle.metadata?.winner)

  return (
    <>
      <section className="relative overflow-hidden border-b-4 border-black bg-sonic-deep">
        {battle.metadata?.cover_image?.imgix_url && (
          <img
            src={`${battle.metadata.cover_image.imgix_url}?w=2400&h=1000&fit=crop&auto=format,compress`}
            alt={battle.title}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        )}
        <div className="speed-lines absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <Link href="/battles" className="text-sm font-bold uppercase tracking-widest text-sonic-yellow hover:underline">
            ← All battles
          </Link>
          <h1 className="comic-title mt-4 text-5xl leading-none sm:text-7xl">{battle.title}</h1>
          {battle.metadata?.arena && (
            <p className="mt-3 font-bold uppercase tracking-widest text-sonic-yellow">
              📍 {getMetafieldValue(battle.metadata.arena)}
            </p>
          )}
          {battle.metadata?.summary && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              {toPlainText(getMetafieldValue(battle.metadata.summary))}
            </p>
          )}
          <div className="mt-10">
            <VersusStrip combatants={combatants} winnerId={winner?.id} />
          </div>
        </div>
      </section>

      <section className="halftone mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <SceneViewer scenes={scenes} winnerName={winner?.title ?? ''} />
      </section>
    </>
  )
}