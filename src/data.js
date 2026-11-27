// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit the values below — you never need to touch App.jsx.
//  Anything marked TODO is placeholder text to replace.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Volodymyr',
  lastName: 'Surname', // TODO
  role: 'Software Engineer', // TODO
  location: 'City, Country', // TODO
  available: true, // shows the "open to work" badge in the hero
  tagline:
    'I build bold, fast and friendly digital things — and I care about every pixel and every millisecond.', // TODO
  email: 'you@example.com', // TODO
  // Put your CV PDF into the /public folder (e.g. public/cv.pdf) and set: 'cv.pdf'
  cvFile: '',
  socials: [
    { label: 'GitHub', url: 'https://github.com/USERNAME' }, // TODO
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/USERNAME' }, // TODO
    { label: 'Telegram', url: 'https://t.me/USERNAME' }, // TODO
  ],
}

export const about = [
  "Hi! I'm Volodymyr — a developer who loves turning messy ideas into clean, working products.", // TODO
  'Over the past years I have worked on web apps, internal tools and everything in between. I enjoy learning new tech, solving tricky problems and working with people who care.', // TODO
]

export const stats = [
  { value: '5+', label: 'years of experience' }, // TODO
  { value: '30+', label: 'projects shipped' }, // TODO
  { value: '∞', label: 'cups of coffee' },
]

export const experience = [
  {
    period: '2023 — Now',
    role: 'Senior Developer', // TODO
    company: 'Company One', // TODO
    description:
      'Leading development of the core product, mentoring the team and improving performance across the stack.',
    tags: ['React', 'TypeScript', 'Node.js'],
  },
  {
    period: '2021 — 2023',
    role: 'Developer',
    company: 'Company Two',
    description:
      'Built customer-facing features end-to-end, from database design to polished UI.',
    tags: ['JavaScript', 'PostgreSQL', 'Docker'],
  },
  {
    period: '2019 — 2021',
    role: 'Junior Developer',
    company: 'Company Three',
    description: 'Started my journey: bug fixes, small features, and a lot of learning.',
    tags: ['HTML', 'CSS', 'Python'],
  },
]

export const education = [
  {
    period: '2015 — 2019',
    title: 'BSc in Computer Science', // TODO
    place: 'University Name', // TODO
  },
]

export const projects = [
  {
    title: 'Project Alpha', // TODO
    description: 'A short description of what this project does and why it is cool.',
    tags: ['React', 'Vite'],
    link: 'https://github.com/USERNAME/project-alpha',
  },
  {
    title: 'Project Beta',
    description: 'Another project — maybe an API, a bot, or a mobile app.',
    tags: ['Node.js', 'API'],
    link: 'https://github.com/USERNAME/project-beta',
  },
  {
    title: 'Project Gamma',
    description: 'Something fun you built on a weekend that you are proud of.',
    tags: ['Python', 'Data'],
    link: 'https://github.com/USERNAME/project-gamma',
  },
  {
    title: 'This website',
    description: 'My personal portfolio, built with React + Vite and deployed on GitHub Pages.',
    tags: ['React', 'CSS', 'GitHub Actions'],
    link: 'https://github.com/USERNAME/abdomen',
  },
]

export const skills = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] }, // TODO
  { group: 'Backend', items: ['Node.js', 'Python', 'PostgreSQL', 'REST', 'GraphQL'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Figma', 'CI/CD', 'Linux'] },
  { group: 'Languages', items: ['Ukrainian', 'English', 'German'] },
]
