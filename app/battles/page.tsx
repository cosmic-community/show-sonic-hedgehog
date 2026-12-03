import { getBattles } from '@/lib/cosmic'
import BattleCard from '@/components/BattleCard'

export const revalidate = 60

export const metadata = { title: 'Battles — Show Sonic Hedgehog' }

export default async function BattlesPage() {
  const battles = await getBattles()

  return (
    <div className="halftone mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="comic-title mb-2 text-6xl text-sonic-yellow">Battles</h1>
      <p className="mb-10 text-blue-200">Choose a showdown and watch it unfold panel by panel.</p>
      {battles.length === 0 ? (
        <p className="text-blue-200">No battles found.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {battles.map((battle) => (
            <BattleCard key={battle.id} battle={battle} />
          ))}
        </div>
      )}
    </div>
  )
}