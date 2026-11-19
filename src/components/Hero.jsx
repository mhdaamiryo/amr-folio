import { profile } from '../data/content.js'
export default function Hero() {
  return (
    <section id="top" className="py-16 sm:py-24">
      <p className="text-sm font-medium uppercase tracking-wide text-primary">{profile.role} · {profile.graduation}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{profile.headline}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">{profile.intro}</p>
      <a href="#work" className="mt-8 inline-block rounded bg-primary px-5 py-3 text-sm font-medium text-paper hover:bg-ink">View selected work</a>
    </section>
  )
}
