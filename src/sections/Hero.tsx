import Button from '../components/Button'

const facts = [
  'Free initial assessment',
  'About 8–12 minutes',
  'AI-assisted analysis',
  'Personalised recommendations',
]

export default function Hero() {
  return (
    <section className="bg-ink text-ivory">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pb-32 md:pt-28">
        <p className="type-label text-gold">Business diagnostic</p>
        <h1 className="type-display mt-8 max-w-4xl">
          Your business might be working harder than it needs to.
        </h1>
        <p className="type-lead mt-8 max-w-2xl text-ivory/75">
          Understand how your business operates, uncover areas that need attention and discover
          practical opportunities to improve.
        </p>
        <div className="mt-12">
          <Button type="button">Start Your Assessment</Button>
        </div>
        <ul className="mt-16 grid gap-3 border-t border-ivory/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact} className="type-label text-ivory/60">
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}