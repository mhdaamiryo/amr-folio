import Section from './Section.jsx'
import { projects } from '../data/content.js'

function Shot({ p }) {
  if (p.screenshot) return <img src={p.screenshot} alt={`${p.title} screenshot`} className="aspect-[16/10] w-full rounded border border-ink/15 object-cover" />
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center rounded border border-dashed border-primary/40 bg-accent px-4 text-center text-sm text-ink">
      Real screenshot pending
    </div>
  )
}

export default function Work() {
  return (
    <Section id="work" title="Selected work">
      <div className="space-y-12">
        {projects.map((p, i) => (
          <article key={p.id} className="grid gap-6 md:grid-cols-2 md:items-start">
            <div className={i % 2 ? 'md:order-2' : ''}><Shot p={p} /></div>
            <div>
              {p.kind && <p className="text-sm font-medium text-primary">{p.kind}</p>}
              <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
              {p.summary ? <p className="mt-3 leading-relaxed text-ink/70">{p.summary}</p>
                : <p className="mt-3 leading-relaxed text-ink/70">Project details will be added after review.</p>}
              {p.evidence.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
                  {p.evidence.map((e) => <li key={e}>{e}</li>)}
                </ul>
              )}
              {p.stack.length > 0 && <p className="mt-4 text-sm text-ink/70">{p.stack.join(' · ')}</p>}
              <div className="mt-5 flex gap-4 text-sm font-medium">
                {p.links.demo && <a className="text-primary underline underline-offset-4" href={p.links.demo}>Live demo</a>}
                {p.links.code && <a className="text-primary underline underline-offset-4" href={p.links.code}>Code</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
