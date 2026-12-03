import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-black bg-sonic-blue">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 -skew-x-12 items-center justify-center rounded-md border-4 border-black bg-sonic-yellow text-xl shadow-comic-sm transition-transform group-hover:-translate-y-0.5">
            ⚡
          </span>
          <span className="comic-title text-2xl leading-none sm:text-3xl">Show Sonic Hedgehog</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-extrabold uppercase sm:gap-3">
          <Link href="/battles" className="rounded-md px-2 py-1 hover:bg-sonic-red sm:px-3">
            Battles
          </Link>
          <Link href="/characters" className="rounded-md px-2 py-1 hover:bg-sonic-red sm:px-3">
            Characters
          </Link>
        </nav>
      </div>
    </header>
  )
}