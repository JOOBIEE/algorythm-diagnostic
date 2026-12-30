const links = [
  { href: '#services', label: 'Services' },
  { href: '#diagnostic', label: 'Diagnostic' },
  { href: '#contact', label: 'Contact' },
]

export default function SiteHeader() {
  return (
    <header className="border-b border-ivory/10 bg-ink text-ivory">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <a href="/" className="flex items-center gap-3" aria-label="Algorythm Labs home">
          <img
            src="/logo-mark-for-dark.png"
            alt=""
            width={366}
            height={332}
            className="h-9 w-auto"
          />
          <span className="font-display text-xl tracking-wide">Algorythm Labs</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="type-label text-ivory/70 transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#diagnostic"
          className="type-label hidden border border-gold px-4 py-3 text-gold transition-colors hover:bg-gold hover:text-night sm:inline-block"
        >
          Free diagnostic
        </a>
      </div>
    </header>
  )
}