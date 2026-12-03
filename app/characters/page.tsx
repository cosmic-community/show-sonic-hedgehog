import { getCharacters } from '@/lib/cosmic'
import CharacterCard from '@/components/CharacterCard'

export const revalidate = 60

export const metadata = { title: 'Characters — Show Sonic Hedgehog' }

export default async function CharactersPage() {
  const characters = await getCharacters()

  return (
    <div className="halftone mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="comic-title mb-2 text-6xl text-sonic-yellow">Characters</h1>
      <p className="mb-10 text-blue-200">Meet the fighters, their power-ups and signature moves.</p>
      {characters.length === 0 ? (
        <p className="text-blue-200">No characters found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  )
}