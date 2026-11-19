import Section from './Section.jsx'
import { about } from '../data/content.js'
export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-4 leading-relaxed">{about.map((t) => <p key={t}>{t}</p>)}</div>
    </Section>
  )
}
