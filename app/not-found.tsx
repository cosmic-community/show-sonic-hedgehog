import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="speed-lines flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="comic-title text-8xl text-sonic-yellow">404!</h1>
      <p className="mt-4 text-xl text-blue-100">This page zoomed off too fast.</p>
      <Link href="/" className="comic-button mt-8 bg-sonic-red text-white">
        Back to base
      </Link>
    </div>
  )
}