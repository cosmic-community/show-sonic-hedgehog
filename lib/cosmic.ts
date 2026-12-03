import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import type { Battle, Character, Scene } from '@/types'
import { getMetafieldValue, toNumber } from '@/lib/utils'

export { getMetafieldValue }

// Write-capable client (server only). Page reads go through getCosmic().
export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getDateValue(item: {
  published_at?: string | null
  modified_at?: string | null
  created_at?: string | null
}): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

const PROPS: string[] = ['id', 'slug', 'title', 'type', 'metadata', 'created_at', 'modified_at', 'published_at']

function handleError<T>(error: unknown, fallback: T, label: string): T {
  if (hasStatus(error) && error.status === 404) return fallback
  console.error(`Cosmic error (${label}):`, error)
  return fallback
}

export async function getBattles(): Promise<Battle[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.find({ type: 'battles' }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    const battles = (response.objects ?? []) as Battle[]
    return battles.sort((a, b) => getDateValue(b) - getDateValue(a))
  } catch (error) {
    return handleError<Battle[]>(error, [], 'battles')
  }
}

export async function getBattle(slug: string): Promise<Battle | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.findOne({ type: 'battles', slug }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    return (response.object as Battle) ?? null
  } catch (error) {
    return handleError<Battle | null>(error, null, 'battle')
  }
}

export async function getScenesForBattle(battleId: string): Promise<Scene[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'scenes', 'metadata.battle': battleId })
      .props(PROPS)
      .depth(1)
    const response = previewToken ? await query.status('any') : await query
    const scenes = (response.objects ?? []) as Scene[]
    return scenes.sort(
      (a, b) => toNumber(a.metadata?.scene_number) - toNumber(b.metadata?.scene_number)
    )
  } catch (error) {
    return handleError<Scene[]>(error, [], 'scenes')
  }
}

export async function getCharacters(): Promise<Character[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.find({ type: 'characters' }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    const characters = (response.objects ?? []) as Character[]
    return characters.sort((a, b) => a.title.localeCompare(b.title))
  } catch (error) {
    return handleError<Character[]>(error, [], 'characters')
  }
}

export async function getCharacter(slug: string): Promise<Character | null> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects.findOne({ type: 'characters', slug }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    return (response.object as Character) ?? null
  } catch (error) {
    return handleError<Character | null>(error, null, 'character')
  }
}

export async function getBattlesForCharacter(characterId: string): Promise<Battle[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type: 'battles', 'metadata.combatants': characterId })
      .props(PROPS)
      .depth(1)
    const response = previewToken ? await query.status('any') : await query
    const battles = (response.objects ?? []) as Battle[]
    return battles.sort((a, b) => getDateValue(b) - getDateValue(a))
  } catch (error) {
    return handleError<Battle[]>(error, [], 'character battles')
  }
}