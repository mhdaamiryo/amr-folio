import Section from './Section.jsx'
import { links } from '../data/content.js'
export default function Contact() {
  const items = [['GitHub', links.github], ['LinkedIn', links.linkedin], ['Email', links.email && `mailto:${links.email}`]].filter(([, u]) => u)
  return (
    <Section id="contact" title="Contact">
      {items.length ? (
        <ul className="flex gap-6 font-medium">
          {items.map(([l, u]) => <li key={l}><a className="text-primary underline underline-offset-4" href={u}>{l}</a></li>)}
        </ul>
      ) : <p className="text-ink/70">Contact links will be added after review.</p>}
    </Section>
  )
}
