// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit the values below — you never need to touch App.jsx.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Volodymyr',
  lastName: 'Cherevko',
  role: 'Computer Science Student',
  location: 'Warsaw, Poland',
  available: true, // shows the "open to work" badge in the hero
  tagline:
    'Computer Science student at PJATK with a background in olympiad programming. I enjoy algorithms, optimization and building things that work.',
  email: 'cherevko.v.p.09@gmail.com',
  // Put your CV PDF into the /public folder (e.g. public/cv.pdf) and set: 'cv.pdf'
  cvFile: '',
  socials: [
    { label: 'GitHub', url: 'https://github.com/exN1hilo' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/volodymyr-cherevko-9a5056210/' },
    { label: 'Telegram', url: 'https://t.me/wouldbythat' },
  ],
}

export const about = [
  "Hi! I'm Volodymyr — a Computer Science student based in Warsaw, Poland.",
  'I started competing in informatics olympiads in 8th grade, won the regional stage in 2025 and took part in the national stage of the Ukrainian Olympiad in Informatics (UOI). Now I am studying for my Bachelor’s degree in Computer Science at PJATK.',
]

export const stats = [
  { value: '2025', label: 'regional olympiad winner' },
  { value: 'UOI', label: 'national stage participant' },
  { value: '4', label: 'languages spoken' },
]

export const experience = [
  {
    period: '2025',
    role: 'Participant, national stage',
    company: 'Ukrainian Olympiad in Informatics (UOI)',
    description:
      'Won the regional stage of the olympiad in informatics and qualified for the national stage of UOI.',
    tags: ['Algorithms', 'Data Structures', 'Competitive Programming'],
  },
  {
    period: '8th grade — 2025',
    role: 'Olympiad participant',
    company: 'School olympiads in informatics',
    description:
      'Started taking part in olympiads in informatics in 8th grade, solving algorithmic problems and preparing for higher stages.',
    tags: ['Algorithms', 'Problem Solving'],
  },
]

export const education = [
  {
    period: '2026 — 2030',
    title: 'Bachelor’s degree in Computer Science',
    place: 'PJATK (Polish-Japanese Academy of Information Technology)',
  },
]

export const projects = [
  {
    title: 'LOD-QAOA',
    description:
      'Choosing a level of detail for each object in a 3D scene under a triangle budget, written as a QUBO and solved with QAOA (Qiskit), then compared with exact dynamic programming, greedy and random baselines.',
    tags: ['Python', 'Qiskit', 'Quantum Computing', 'Optimization'],
    link: 'https://github.com/exN1hilo/lodqa',
  },
  {
    title: 'This website',
    description: 'My personal portfolio, built with React + Vite and deployed on GitHub Pages.',
    tags: ['React', 'CSS', 'GitHub Actions'],
    link: 'https://github.com/exN1hilo/abdomen',
  },
]

export const skills = [
  { group: 'Programming', items: ['Python', 'JavaScript', 'React', 'HTML', 'CSS'] },
  { group: 'CS', items: ['Algorithms', 'Data Structures', 'Optimization', 'Quantum Computing (Qiskit)'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Vite'] },
  {
    group: 'Languages',
    items: ['Ukrainian (native)', 'Russian (native)', 'English (B2+)', 'Polish (B2)'],
  },
]
