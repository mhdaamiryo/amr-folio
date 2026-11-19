// Single source of truth. Links render only when a real URL is present.
// Anything not yet confirmed by Aamir is left empty or flagged `pending`.

export const profile = {
  name: 'Muhammed Aamir',
  role: 'Computer Science student',
  graduation: 'Expected graduation 2028',
  headline: 'I learn by building.',
  intro:
    "I'm a computer science student who learns by building. I'd rather show what I've actually made than make big claims about it.",
}

export const links = {
  github: '', // add real profile URL after review
  linkedin: '', // provided after design review
  email: '', // provided after design review
}

export const projects = [
  {
    id: 'flyrank',
    title: 'FlyRank ML Internship',
    kind: 'Internship work · weekly assignments',
    summary:
      'Weekly assignments and practical data and machine-learning tasks completed as part of my ML internship at FlyRank.',
    evidence: [
      'Data contract checked on the March 2026 partition: no duplicate grain keys across 9,841,378 rows, 55 clients and 331,437 content items.',
      'A leakage demonstration: 73.93% accuracy when evaluated honestly versus 100% when leaky. This illustrates why leakage matters and is not a model result.',
    ],
    stack: [],
    screenshot: null, // real notebook crop pending (client IDs/tokens must be removed)
    links: { demo: '', code: '' },
  },
  {
    id: 'schoolpage',
    title: 'SchoolPage',
    kind: '',
    summary: '',
    evidence: [],
    stack: [],
    screenshot: null, // desktop + enquiry form captures pending
    links: { demo: '', code: '' },
    pending: true,
  },
  {
    id: 'two-good-co',
    title: 'Two Good Co Homepage Recreation',
    kind: '',
    summary: '',
    evidence: [],
    stack: [],
    screenshot: null, // desktop + mobile captures pending
    links: { demo: '', code: '' },
    pending: true,
  },
]

export const experience = [
  {
    org: 'FlyRank',
    role: 'Machine learning intern',
    note: 'Weekly assignments and practical data and ML tasks.',
  },
]

export const about = [
  "I'm studying computer science, with an expected graduation in 2028.",
  'My interests sit across computer science, AI and the web. I care most about work I can show: working code, real screenshots and honest notes on what is finished and what is not.',
]
