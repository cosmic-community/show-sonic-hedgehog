'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import type { Scene } from '@/types'
import { getMetafieldValue, asCharacters, toPlainText } from '@/lib/utils'

interface SceneViewerProps {
  scenes: Scene[]
  winnerName: string
}

export default function SceneViewer({ scenes, winnerName }: SceneViewerProps) {
  const [index, setIndex] = useState<number>(0)
  const total = scenes.length

  const go = useCallback(
    (step: number) => setIndex((i) => Math.min(Math.max(i + step, 0), Math.max(total - 1, 0))),
    [total]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const scene = scenes[index]
  if (!scene || total === 0) {
    return (
      <div className="rounded-2xl border-4 border-black bg-white p-10 text-center text-sonic-ink shadow-comic">
        <p className="font-display text-3xl">No scenes yet for this battle.</p>
      </div>
    )
  }

  const m = scene.metadata
  const sceneNumber = getMetafieldValue(m?.scene_number) || String(index + 1)
  const sceneType = getMetafieldValue(m?.scene_type)
  const action = toPlainText(getMetafieldValue(m?.action))
  const dialogue = toPlainText(getMetafieldValue(m?.dialogue))
  const cast = asCharacters(m?.characters_in_scene)
  const isLast = index === total - 1
  const progress = ((index + 1) / total) * 100

  return (
    <div>
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between font-display text-xl">
          <span className="text-sonic-yellow">Scene {index + 1} / {total}</span>
          <span className="text-sm font-sans font-bold uppercase tracking-widest text-blue-200">← → keys work too</span>
        </div>
        <div className="h-4 overflow-hidden rounded-full border-4 border-black bg-sonic-deep">
          <div
            className="h-full bg-gradient-to-r from-sonic-blue via-sonic-yellow to-sonic-red transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Panel */}
      <article
        key={scene.id}
        className="animate-panel-in overflow-hidden rounded-2xl border-4 border-black bg-white text-sonic-ink shadow-comic"
      >
        <div className="relative aspect-video bg-sonic-blue">
          {m?.scene_image?.imgix_url ? (
            <img
              src={`${m.scene_image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={scene.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="speed-lines h-full w-full" />
          )}
          <span className="skew-tag absolute left-4 top-4 bg-sonic-red text-white">Scene {sceneNumber}</span>
          {sceneType && (
            <span className="skew-tag absolute right-4 top-4 bg-sonic-yellow text-sonic-ink">{sceneType}</span>
          )}
        </div>
        <div className="space-y-5 p-6 sm:p-8">
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">{scene.title}</h2>
          {action && <p className="whitespace-pre-line text-lg leading-relaxed text-gray-800">{action}</p>}
          {dialogue && (
            <div className="speech-bubble">
              <p className="font-display text-2xl leading-snug">“{dialogue.replace(/^["“]|["”]$/g, '')}”</p>
            </div>
          )}
          {cast.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {cast.map((c) => (
                <Link
                  key={c.id}
                  href={`/characters/${c.slug}`}
                  className="rounded-full border-2 border-black bg-sonic-blue px-3 py-1 text-sm font-bold text-white hover:bg-sonic-red"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={() => go(-1)}
          disabled={index === 0}
          className="comic-button bg-sonic-blue text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          ◀ Prev
        </button>
        <div className="hidden flex-wrap justify-center gap-2 sm:flex">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to scene ${i + 1}`}
              className={`h-4 w-4 rounded-full border-2 border-black transition-all ${
                i === index ? 'scale-125 bg-sonic-yellow' : i < index ? 'bg-sonic-red' : 'bg-white'
              }`}
            />
          ))}
        </div>
        {isLast ? (
          <button onClick={() => setIndex(0)} className="comic-button bg-sonic-yellow text-sonic-ink">
            ↺ Replay
          </button>
        ) : (
          <button onClick={() => go(1)} className="comic-button bg-sonic-red text-white">
            Next ▶
          </button>
        )}
      </div>

      {isLast && (
        <div className="animate-pop mt-10 text-center">
          <p className="comic-title text-6xl text-sonic-yellow">K.O.!</p>
          {winnerName && <p className="mt-2 font-display text-3xl">{winnerName} wins!</p>}
        </div>
      )}
    </div>
  )
}