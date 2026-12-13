export const profile = {
  name: 'Muhammed Aamir',
  role: 'Computer Science & Engineering student',
  graduation: '2024–2028 · VJCET · KTU',
  headline: 'I learn by building.',
  intro: 'I’m Aamir — a computer science student interested in AI, data and the web. I turn what I learn into practical projects, experiment with new tools, and keep improving one build at a time.',
  location: 'Kerala, India',
  cgpa: '8.37',
}

export const links = {
  github: 'https://github.com/mhdaamiryo',
  linkedin: '',
  email: '',
}

export const projects = [
  {
    id: 'flyrank',
    number: '01',
    title: 'FlyRank — ML Internship',
    category: 'Machine learning · Data analysis',
    description: 'Practical machine-learning and data tasks completed during an internship. Worked with large content datasets, validation checks and experiments that highlight the importance of reliable evaluation.',
    highlights: ['Validated a data contract across 9.84M rows, 55 clients and 331K content items.', 'Demonstrated label leakage: 73.93% honest baseline versus 100% with leakage — a cautionary experiment, not a production model score.'],
    stack: ['Python', 'Pandas', 'NumPy', 'Jupyter / Colab'],
    url: 'https://github.com/mhdaamiryo/fly-ml',
    live: '',
    label: 'Internship',
    visual: 'data',
  },
  {
    id: 'schoolpage',
    number: '02',
    title: 'SchoolPage',
    category: 'Web development · React',
    description: 'A website for Sri Sai Inter College, designed to make school information and enquiry access clearer for students and parents.',
    highlights: ['Responsive React interface with an enquiry flow.', 'Integrated EmailJS to handle enquiry submissions.'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'EmailJS'],
    url: '',
    live: '',
    label: 'Web project',
    visual: 'school',
  },
  {
    id: 'two-good',
    number: '03',
    title: 'Two Good Co — Homepage Recreation',
    category: 'Frontend · Interaction design',
    description: 'A frontend recreation focused on translating a bold reference website into a responsive page, with attention to layout, typography and motion.',
    highlights: ['Built as a hands-on frontend practice project.', 'Explored responsive layouts and animation-led presentation.'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: '',
    live: 'https://two-good-clone.vercel.app',
    label: 'Frontend',
    visual: 'two-good',
  },
  {
    id: 'nma-roots',
    number: '04',
    title: 'NMA Roots',
    category: 'Full-stack · Community project',
    description: 'A private family-tree website that helps relatives explore and maintain shared family connections, with a member access and approval flow.',
    highlights: ['Built with Supabase authentication and database integration.', 'Added an admin approval workflow for new registrations.'],
    stack: ['React', 'Supabase', 'Vercel'],
    url: '',
    live: 'https://nma-roots.vercel.app',
    label: 'Full-stack',
    visual: 'roots',
  },
  {
    id: 'sojourner',
    number: '05',
    title: 'Sojourner — NASA Space Apps',
    category: 'Hackathon · Web experience',
    description: 'A team project created for NASA Space Apps Challenge with Toros Digital, exploring a space-science challenge through a web experience.',
    highlights: ['Collaborated as part of team Toros Digital.', 'Built and deployed the project experience.'],
    stack: ['Web development', 'Team collaboration'],
    url: '',
    live: 'https://nasaproject-sigma.vercel.app',
    label: 'Hackathon',
    visual: 'space',
  },
  {
    id: 'smart-cart',
    number: '06',
    title: 'Smart Cart / Digital Irrigation',
    category: 'Embedded systems · Academic project',
    description: 'An academic embedded-systems build using a microcontroller and soil-moisture sensing to automate a small irrigation setup.',
    highlights: ['Used a capacitive soil-moisture sensor to monitor soil conditions.', 'Worked with an STM32 Blue Pill, LCD and relay-controlled pump.'],
    stack: ['STM32', 'Embedded C', 'Sensors', 'LCD'],
    url: '',
    live: '',
    label: 'Hardware',
    visual: 'hardware',
  },
]

export const experience = [
  {
    org: 'FlyRank',
    role: 'Machine Learning Intern',
    period: '2026',
    note: 'Worked through practical data and machine-learning assignments, including dataset validation and evaluation experiments.',
  },
  {
    org: 'NASA Space Apps Challenge',
    role: 'Participant · Team Toros Digital',
    period: '2026',
    note: 'Collaborated on the Sojourner project and helped build its web experience.',
  },
]

export const education = [
  { institution: 'Viswajyothi College of Engineering & Technology', qualification: 'B.Tech — Computer Science and Engineering', detail: 'KTU · 2024–2028 · Current confirmed CGPA: 8.37 (through S4)' },
  { institution: 'Green Valley Public School, Kothamangalam', qualification: 'Higher Secondary · CBSE', detail: 'Class XII · 78%' },
  { institution: 'Green Valley Public School, Kothamangalam', qualification: 'Secondary · CBSE', detail: 'Class X · 84%' },
]

export const skillGroups = [
  { title: 'Programming', skills: ['C', 'Java', 'Python'] },
  { title: 'Web development', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind CSS'] },
  { title: 'Data & AI', skills: ['Pandas', 'NumPy', 'Machine Learning fundamentals', 'Google Colab'] },
  { title: 'Tools & platforms', skills: ['Git', 'GitHub', 'VS Code', 'Supabase', 'Vercel', 'Linux'] },
  { title: 'Embedded systems', skills: ['STM32', 'Embedded C', 'Sensors', 'Microcontrollers'] },
]

export const learning = [
  { name: 'Python Basics', provider: 'NASSCOM FutureSkills Prime', status: 'Learning' },
  { name: 'AI / ML & Deep Learning', provider: 'NASSCOM FutureSkills Prime', status: 'Learning' },
]

export const about = [
  'I’m pursuing a B.Tech in Computer Science and Engineering at Viswajyothi College of Engineering & Technology under APJ Abdul Kalam Technological University.',
  'I enjoy building things that make concepts feel real — from responsive websites and small full-stack apps to data experiments and microcontroller projects. I’m currently strengthening my foundations in Python, data analysis and machine learning.',
  'I believe a portfolio should show the work honestly: what I built, what I learned and what I’m still improving.',
]
