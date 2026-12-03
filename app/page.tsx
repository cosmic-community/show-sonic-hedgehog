import Link from 'next/link'
import { getBattles, getCharacters } from '@/lib/cosmic'
import { getMetafieldValue, asCharacters, asCharacter, toPlainText } from '@/lib/utils'
import BattleCard from '@/components/BattleCard'
import CharacterCard from '@/components/CharacterCard'
import VersusStrip from '@/components/VersusStrip'

export const revalidate = 60

export default async function HomePage() {
  const [battles, characters] = await Promise.all([getBattles(), getCharacters()])
  const featured = battles[0]

  return (
    <>
      <section className="relative overflow-hidden border-b-4 border-black bg-sonic-deep">
        {featured?.metadata?.cover_image?.imgix_url && (
          <img
            src={`${featured.metadata.cover_image.imgix_url}?w=2400&h=1300&fit=crop&auto=format,compress`}
            alt={featured.title}
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-sonic-deep via-sonic-deep/80 to-transparent" />
        <div className="speed-lines absolute inset-0 opacity-40" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32">
          <span className="skew-tag bg-sonic-yellow text-sonic-ink">⚡ Featured Battle</span>
          {featured ? (
            <>
              <h1 className="comic-title mt-6 max-w-3xl text-5xl leading-none sm:text-7xl md:text-8xl">
                {featured.title}
              </h1>
              {featured.metadata?.arena && (
                <p className="mt-4 text-lg font-bold uppercase tracking-widest text-sonic-yellow">
                  📍 {getMetafieldValue(featured.metadata.arena)}
                </p>
              )}
              {featured.metadata?.summary && (
                <p className="mt-4 max-w-2xl text-lg text-blue-100">
                  {toPlainText(getMetafieldValue(featured.metadata.summary))}
                </p>
              )}
              <div className="mt-8 max-w-xl">
                <VersusStrip
                  combatants={asCharacters(featured.metadata?.combatants)}
                  winnerId={asCharacter(featured.metadata?.winner)?.id}
                  size="sm"
                />
              </div>
              <Link href={`/battles/${featured.slug}`} className="comic-button mt-10 bg-sonic-red text-white">
                ▶ Watch the Battle
              </Link>
            </>
          ) : (
            <h1 className="comic-title mt-6 text-6xl">No battles yet!</h1>
          )}
        </div>
      </section>

      <section id="battles" className="halftone mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="comic-title text-5xl text-sonic-yellow">All Battles</h2>
          <Link href="/battles" className="font-bold text-sonic-yellow hover:underline">
            See all →
          </Link>
        </div>
        {battles.length === 0 ? (
          <p className="text-blue-200">Add battles in Cosmic to get the action started.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {battles.map((battle) => (
              <BattleCard key={battle.id} battle={battle} />
            ))}
          </div>
        )}
      </section>

      {characters.length > 0 && (
        <section className="border-t-4 border-black bg-sonic-blue/20 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex items-end justify-between gap-4">
              <h2 className="comic-title text-5xl">The Fighters</h2>
              <Link href="/characters" className="font-bold text-sonic-yellow hover:underline">
                All characters →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {characters.slice(0, 4).map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}