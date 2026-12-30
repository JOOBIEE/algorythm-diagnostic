export default function SiteHeader() {
  return (
    <header className="border-b border-ivory/10 bg-ink text-ivory">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className="font-display text-xl tracking-wide">
          Algorythm Labs
        </a>
        <nav aria-label="Primary">
          <a href="#how-it-works" className="type-label text-ivory/70 hover:text-ivory">
            How it works
          </a>
        </nav>
      </div>
    </header>
  )
}