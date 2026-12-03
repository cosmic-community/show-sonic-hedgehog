export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t-4 border-black bg-sonic-red py-8">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="comic-title text-2xl">Gotta go fast!</p>
        <p className="mt-2 text-sm text-red-100">
          © {year} Show Sonic Hedgehog · An unofficial fan project. Not affiliated with any game publisher.
        </p>
      </div>
    </footer>
  )
}