import ApiStatus from '../components/ApiStatus'

const roles = [
  {
    name: 'Display',
    spec: 'Aldrich, 40 to 72px',
    cls: 'type-display',
    sample: 'Your business might be working harder than it needs to.',
  },
  {
    name: 'Heading 1',
    spec: 'Aldrich, 32 to 48px',
    cls: 'type-h1',
    sample: 'Understand how your business operates',
  },
  {
    name: 'Heading 2',
    spec: 'Aldrich, 24 to 32px',
    cls: 'type-h2',
    sample: 'Uncover areas that need attention',
  },
  {
    name: 'Heading 3',
    spec: 'Aldrich, 20px',
    cls: 'type-h3',
    sample: 'Market and customers',
  },
  {
    name: 'Lead',
    spec: 'Inter, 20px',
    cls: 'type-lead text-graphite',
    sample:
      'A short introduction that sets up the section and tells the reader what comes next.',
  },
  {
    name: 'Body',
    spec: 'Inter, 16px',
    cls: 'type-body',
    sample:
      'Body text carries the explanation. It stays in the reading face, with generous line spacing and a comfortable line length.',
  },
  {
    name: 'Small',
    spec: 'Inter, 14px',
    cls: 'type-small text-graphite',
    sample: 'Supporting notes, captions and hints sit here.',
  },
  {
    name: 'Label',
    spec: 'IBM Plex Mono, 12px caps',
    cls: 'type-label text-graphite',
    sample: 'Stage 2 of 5',
  },
]

function TypeSpecimen() {
  return (
    <>
      <header className="bg-ink text-ivory">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
          <p className="type-label text-gold">Type hierarchy specimen</p>
          <h1 className="type-display mt-6 max-w-3xl">
            Your business might be working harder than it needs to.
          </h1>
          <p className="type-lead mt-6 max-w-2xl text-ivory/75">
            Understand how your business operates, uncover areas that need attention and discover
            practical opportunities to improve.
          </p>
          <div className="mt-10 h-px w-24 bg-gold" />
        </div>
      </header>

      <main className="bg-ivory text-ink">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="type-h1">Type roles</h2>
          <p className="type-body mt-4 max-w-2xl text-graphite">
            Aldrich has one weight, so hierarchy comes from size, spacing, case and colour. Inter
            carries the reading text. IBM Plex Mono labels and references.
          </p>

          <dl className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
            {roles.map((role) => (
              <div key={role.name} className="grid gap-4 py-8 md:grid-cols-[13rem_1fr]">
                <dt className="type-label text-graphite">
                  {role.name}
                  <span className="mt-1 block normal-case tracking-normal">{role.spec}</span>
                </dt>
                <dd>
                  <p className={role.cls}>{role.sample}</p>
                </dd>
              </div>
            ))}
          </dl>
          <ApiStatus />
        </div>
      </main>
    </>
  )
}

export default TypeSpecimen
