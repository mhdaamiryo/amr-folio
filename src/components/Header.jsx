import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'

const nav = [['Work', '#work'], ['Experience', '#experience'], ['About', '#about'], ['Contact', '#contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const btn = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3 font-semibold" aria-label="Muhammed Aamir, home">
          <Logo />
          <span>Muhammed Aamir</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-6 text-sm">
            {nav.map(([label, href]) => (
              <li key={href}><a href={href} className="py-2 text-ink/70 hover:text-primary">{label}</a></li>
            ))}
          </ul>
        </nav>

        <button
          ref={btn}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded border border-ink/15 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#171A1F" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M4 4l12 12M16 4 4 16" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-ink/15 md:hidden">
          <ul className="mx-auto max-w-5xl px-4 py-2 sm:px-6">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium hover:text-primary">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
