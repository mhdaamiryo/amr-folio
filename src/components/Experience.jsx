import Section from './Section.jsx'
import { experience } from '../data/content.js'
export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="space-y-6">
        {experience.map((e) => (
          <li key={e.org}>
            <p className="font-semibold">{e.role} · {e.org}</p>
            <p className="mt-1 text-ink/70">{e.note}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
