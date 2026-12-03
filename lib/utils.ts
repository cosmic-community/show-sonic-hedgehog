import type { Character } from '@/types'

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function toNumber(value: unknown): number {
  const n = Number(getMetafieldValue(value))
  return Number.isFinite(n) ? n : 0
}

export function toPlainText(value: string): string {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+\n/g, '\n').trim()
}

function isCharacter(value: unknown): value is Character {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'title' in value &&
    'slug' in value
  )
}

export function asCharacters(value: unknown): Character[] {
  if (!Array.isArray(value)) return []
  return value.filter(isCharacter)
}

export function asCharacter(value: unknown): Character | undefined {
  return isCharacter(value) ? value : undefined
}

const COLOR_MAP: Record<string, string> = {
  blue: '#1e5eff',
  red: '#e4002b',
  yellow: '#ffd000',
  gold: '#ffc400',
  green: '#22c55e',
  orange: '#f97316',
  purple: '#8b5cf6',
  pink: '#ec4899',
  black: '#111827',
  white: '#f8fafc',
}

export function colorFromSignature(value: string): string {
  const v = value.trim().toLowerCase()
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return v
  const match = Object.keys(COLOR_MAP).find((name) => v.includes(name))
  return match ? (COLOR_MAP[match] ?? '#1e5eff') : '#1e5eff'
}