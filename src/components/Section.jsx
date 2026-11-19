export default function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-16 border-t border-ink/15 py-14">
      <h2 id={`${id}-h`} className="mb-8 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}
