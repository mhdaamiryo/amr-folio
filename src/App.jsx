import { useEffect, useState } from 'react'
import { profile, links, projects, experience, education, skillGroups, learning, about } from './data/content.js'

function IntroSequence() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1900)
    return () => window.clearTimeout(timer)
  }, [])
  return <div className={`intro-screen ${visible ? 'intro-active' : 'intro-exit'}`} aria-hidden="true">
    <div className="intro-top"><span>AMR / PORTFOLIO</span><span>2026 — 2027</span></div>
    <div className="intro-center"><span className="intro-kicker">A DIGITAL INTRODUCTION</span><strong>MUHAMMED<br/><em>AAMIR.</em></strong><span className="intro-line"><i/></span></div>
    <div className="intro-bottom"><span>DESIGNING · DEVELOPING · LEARNING</span><span>PLEASE WAIT</span></div>
  </div>
}

function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = document.querySelectorAll('.hero-copy > *, .hero-art, .hero-meta, .section-title, .project-card, .project-visual, .about-grid > *, .about-lead, .about-body, .skill-group, .learning-row, .timeline-item, .education-item, .academic-stat, .contact-inner, .contact-inner h2, .contact-side')
    targets.forEach((el, i) => {
      el.classList.add('reveal')
      if (el.matches('.project-visual, .hero-art, .contact-inner h2')) el.classList.add('reveal-zoom')
      if (el.classList.contains('project-card') || el.classList.contains('skill-group') || el.classList.contains('timeline-item') || el.classList.contains('education-item')) {
        el.style.setProperty('--reveal-delay', `${(i % 6) * 75}ms`)
      }
    })
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' })
    targets.forEach(el => observer.observe(el))

    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--scroll-progress', max > 0 ? `${(window.scrollY / max) * 100}%` : '0%')
      document.body.classList.toggle('has-scrolled', window.scrollY > 24)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })

    const art = document.querySelector('.hero-art')
    const moveArt = event => {
      const rect = art.getBoundingClientRect()
      art.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`)
      art.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`)
    }
    if (art && window.matchMedia('(pointer: fine)').matches) art.addEventListener('pointermove', moveArt)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateScroll)
      if (art) art.removeEventListener('pointermove', moveArt)
    }
  }, [])
  return <div className="scroll-progress" aria-hidden="true" />
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}
function SectionTitle({ index, eyebrow, title, note }) {
  return <div className="section-title"><div><span className="eyebrow">{index} / {eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>
}
function ProjectVisual({ project }) {
  return <div className={`project-visual visual-${project.visual}`}>
    <div className="visual-top"><span>AMR / SELECTED WORK</span><span>{project.number}</span></div>
    {project.visual === 'data' ? <div className="data-art"><div className="data-number">9.84<span>M</span></div><div className="data-caption">ROWS VALIDATED</div><div className="data-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="data-foot">DATA · SIGNAL · INSIGHT</div></div> :
    project.visual === 'school' ? <div className="school-art"><div className="school-mark">S<span>S</span></div><div className="school-name">SRI SAI<br/>INTER COLLEGE</div><div className="school-line"/></div> :
    project.visual === 'two-good' ? <div className="good-art"><span>GOOD</span><span>THINGS</span><small>HOMEPAGE STUDY — 2025</small></div> :
    project.visual === 'roots' ? <div className="roots-art"><div className="root-node main-node">ROOTS</div><div className="root-branch"><i/><i/><i/></div><div className="root-nodes"><b/><b/><b/></div></div> :
    project.visual === 'space' ? <div className="space-art"><span className="orbit orbit-one"/><span className="orbit orbit-two"/><span className="planet"/><strong>SOJOURNER</strong><small>EXPLORE BEYOND</small></div> :
    <div className="hardware-art"><div className="chip">STM32</div><div className="circuit-line"/><div className="sensor">MOISTURE<br/>SENSOR</div><div className="hardware-label">SMART IRRIGATION / 01</div></div>}
  </div>
}
function Header() {
  const [open, setOpen] = useState(false)
  const nav = [['Work','#work'],['About','#about'],['Skills','#skills'],['Journey','#journey'],['Contact','#contact']]
  return <header className="site-header"><a className="wordmark" href="#top" aria-label="Aamir home"><span className="mark">A.</span><span>MUHAMMED AAMIR<small>COMPUTER SCIENCE & ENGINEERING</small></span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? 'CLOSE −' : 'MENU +'}</button>
    <nav className={open ? 'nav-open' : ''}>{nav.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}<a className="nav-cta" href="#contact">LET’S TALK <Arrow diagonal/></a></nav>
  </header>
}
function Hero() {
 return <section className="hero" id="top"><div className="hero-copy"><div className="availability"><i/> OPEN TO INTERNSHIPS & OPPORTUNITIES</div><p className="hero-kicker">HELLO, I’M AAMIR — A DEVELOPER IN PROGRESS.</p><h1>I learn<br/>by <em>building.</em></h1><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <Arrow/></a><a className="text-link" href="#about">MORE ABOUT ME <Arrow diagonal/></a></div></div>
 <div className="hero-art"><div className="art-grid"/><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-sun">A<span>.</span></div><div className="art-tag tag-top">CURIOUS BY DEFAULT</div><div className="art-tag tag-bottom">BUILD · LEARN · REPEAT</div><div className="art-index">10° 08' N<br/>76° 37' E</div></div>
 <div className="hero-meta"><span>BASED IN {profile.location.toUpperCase()}</span><span>SCROLL TO DISCOVER ↓</span><span>PORTFOLIO — 2026</span></div></section>
}
function Work() {
 const [systemOpen, setSystemOpen] = useState(false)
 useEffect(() => {
   const section = document.querySelector('.work-section')
   if (!section || !('IntersectionObserver' in window)) { setSystemOpen(true); return }
   const observer = new IntersectionObserver(([entry]) => {
     if (entry.isIntersecting) {
       setSystemOpen(true)
       observer.disconnect()
     }
   }, { threshold: 0.16 })
   observer.observe(section)
   return () => observer.disconnect()
 }, [])
 return <section className={`section work-section ${systemOpen ? 'work-system-open' : ''}`} id="work">
   <SectionTitle index="01" eyebrow="THE THINGS I MAKE" title="Selected work." note="A few experiments, builds and collaborations — each one taught me something new."/>
   <div className="work-system">
     <div className="work-system-window">
       <div className="work-system-bar">
         <div className="work-window-controls"><i/><i/><i/></div>
         <span>AMR_WORKSPACE / SELECTED_PROJECTS</span>
         <span className="work-system-live"><i/> SYSTEM READY</span>
       </div>
       <div className="work-system-toolbar"><span>PROJECT DIRECTORY</span><span>{String(projects.length).padStart(2,'0')} ITEMS</span><span>2024 — 2026</span></div>
       <div className="work-system-list">
         {projects.map(p=><a className="work-system-row" href={`#project-${p.id}`} key={p.id}>
           <span className="work-row-number">{p.number}</span>
           <span className="work-row-name">{p.title}</span>
           <span className="work-row-category">{p.category}</span>
           <span className="work-row-arrow">↗</span>
         </a>)}
       </div>
       <div className="work-system-footer"><span>INDEX / AAMIR.PORTFOLIO</span><span>END OF DIRECTORY</span></div>
     </div>
   </div>
   <div className="project-grid">{projects.map(p=><article className="project-card" id={`project-${p.id}`} key={p.id}><ProjectVisual project={p}/><div className="project-info"><div className="project-meta"><span>{p.number} — {p.category}</span><span className="project-label">{p.label}</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="project-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div>{p.highlights.length>0 && <ul className="project-highlights">{p.highlights.map(h=><li key={h}>{h}</li>)}</ul>}<div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noreferrer">LIVE PROJECT <Arrow diagonal/></a>}{p.url && <a href={p.url} target="_blank" rel="noreferrer">SOURCE CODE <Arrow diagonal/></a>}</div></div></article>)}</div>
 </section>
}
function About() {
 return <section className="section about-section" id="about"><SectionTitle index="02" eyebrow="A LITTLE INTRODUCTION" title="Curiosity, meet code."/><div className="about-grid"><div className="about-lead">Not an expert at everything.<br/><span>Always learning something.</span></div><div className="about-body">{about.map(p=><p key={p}>{p}</p>)}<div className="about-stamp">CURRENTLY<br/><strong>LEARNING<br/>BY DOING.</strong></div></div></div></section>
}
function Skills() {
 return <section className="section skills-section" id="skills"><SectionTitle index="03" eyebrow="MY TOOLKIT" title="Tools I work with." note="A growing toolkit. I’m always adding to it through coursework and projects."/><div className="skills-grid">{skillGroups.map((g,i)=><div className="skill-group" key={g.title}><span className="skill-index">0{i+1}</span><h3>{g.title}</h3><div className="skill-pills">{g.skills.map(s=><span key={s}>{s}</span>)}</div></div>)}</div><div className="learning-row"><div><span className="eyebrow">CURRENT LEARNING</span><h3>Building stronger foundations.</h3></div><div className="learning-items">{learning.map(l=><div key={l.name}><span>{l.provider} · {l.status}</span><strong>{l.name}</strong></div>)}</div></div></section>
}
function Journey() {
 return <section className="section journey-section" id="journey"><SectionTitle index="04" eyebrow="WHERE I’VE BEEN" title="The journey so far."/><div className="journey-grid"><div><span className="eyebrow">EXPERIENCE & ACTIVITIES</span><div className="timeline">{experience.map(e=><div className="timeline-item" key={e.org}><span>{e.period}</span><div><h3>{e.role}</h3><strong>{e.org}</strong><p>{e.note}</p></div></div>)}</div></div><div><span className="eyebrow">EDUCATION</span><div className="education-list">{education.map((e,i)=><div className="education-item" key={e.qualification}><span>0{i+1}</span><div><h3>{e.qualification}</h3><strong>{e.institution}</strong><p>{e.detail}</p></div></div>)}</div><div className="academic-stat"><strong>{profile.cgpa}</strong><span>CGPA · THROUGH SEMESTER 4</span></div></div></div></section>
}
function Contact() {
 return <section className="contact-section" id="contact"><div className="contact-inner"><span className="eyebrow">05 / HAVE A PROJECT IN MIND?</span><h2>Let’s make<br/><em>something</em> happen.</h2><p>I’m always happy to connect, learn about interesting work and explore opportunities to grow.</p><div className="contact-links"><a href={links.github} target="_blank" rel="noreferrer">GITHUB <Arrow diagonal/></a>{links.linkedin && <a href={links.linkedin} target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal/></a>}{links.email && <a href={`mailto:${links.email}`}>EMAIL ME <Arrow diagonal/></a>}</div></div><div className="contact-side">HAVE A GOOD IDEA?<br/>LET’S BUILD IT.</div></section>
}
function Footer() { return <footer className="footer"><a href="#top" className="wordmark"><span className="mark">A.</span><span>MUHAMMED AAMIR<small>COMPUTER SCIENCE & ENGINEERING</small></span></a><span>DESIGNED WITH CURIOSITY · © {new Date().getFullYear()}</span><a href="#top">BACK TO TOP ↑</a></footer> }
export default function App() { return <><IntroSequence/><MotionEffects/><Header/><main><Hero/><Work/><About/><Skills/><Journey/><Contact/></main><Footer/></> }
