import { useEffect, useState } from 'react'
import { profile, about, stats, experience, education, projects, skills } from './data.js'

const COLORS = ['pink', 'yellow', 'blue', 'green', 'purple', 'orange']
const color = (i) => COLORS[i % COLORS.length]

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="logo" aria-label="Back to top" onClick={() => setOpen(false)}>
        <img src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="" />
      </a>
      <button
        className="nav__toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? '✕' : '☰'}
      </button>
      <nav className={`nav__links ${open ? 'open' : ''}`}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="blob blob--pink" />
      <div className="blob blob--blue" />
      <div className="blob blob--yellow" />

      <div className="hero__inner">
        {profile.available && (
          <span className="badge">
            <span className="dot" /> Open to new opportunities
          </span>
        )}
        <p className="hero__hello">Hey there, I&apos;m</p>
        <h1 className="hero__name">
          <span className="hl hl--pink">{profile.firstName}</span>
          <br />
          {profile.lastName}
        </h1>
        <p className="hero__role">
          <span className="sticker sticker--yellow">{profile.role}</span>
          <span className="sticker sticker--green">📍 {profile.location}</span>
        </p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#projects">
            See my work →
          </a>
          {profile.cvFile ? (
            <a className="btn" href={`${import.meta.env.BASE_URL}${profile.cvFile}`} download>
              Download CV ↓
            </a>
          ) : (
            <a className="btn" href="#contact">
              Get in touch
            </a>
          )}
        </div>
      </div>

      <div className="hero__shape" aria-hidden="true">
        <div className="shape shape--circle" />
        <div className="shape shape--square" />
        <div className="shape shape--star">
          <img src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="" />
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = skills.flatMap((s) => s.items)
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={i} className="marquee__item">
            {item} <span className="marquee__star">✺</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionTitle({ kicker, children, c = 'pink' }) {
  return (
    <div className="section__head reveal">
      <span className={`kicker kicker--${c}`}>{kicker}</span>
      <h2 className="section__title">{children}</h2>
    </div>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <SectionTitle kicker="01 / About" c="yellow">
        A little bit about me
      </SectionTitle>
      <div className="about">
        <div className="about__text card reveal">
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="socials">
            {profile.socials.map((s, i) => (
              <a key={s.label} className={`chip chip--${color(i)}`} href={s.url} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="stats">
          {stats.map((s, i) => (
            <div key={s.label} className={`stat card card--${color(i + 2)} reveal`} style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <SectionTitle kicker="02 / Experience" c="blue">
        My journey so far
      </SectionTitle>
      <div className="timeline">
        {experience.map((job, i) => (
          <article key={i} className="timeline__item reveal">
            <span className={`timeline__dot bg--${color(i)}`} />
            <div className="card timeline__card">
              <span className="timeline__period">{job.period}</span>
              <h3>
                {job.role} <span className="at">@ {job.company}</span>
              </h3>
              <p>{job.description}</p>
              <div className="tags">
                {job.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
        {education.map((ed, i) => (
          <article key={`ed-${i}`} className="timeline__item reveal">
            <span className="timeline__dot bg--purple">🎓</span>
            <div className="card timeline__card card--soft">
              <span className="timeline__period">{ed.period}</span>
              <h3>
                {ed.title} <span className="at">@ {ed.place}</span>
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <SectionTitle kicker="03 / Projects" c="green">
        Things I&apos;ve built
      </SectionTitle>
      <div className="projects">
        {projects.map((p, i) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className={`project card card--${color(i)} reveal`}
            style={{ transitionDelay: `${(i % 2) * 120}ms` }}
          >
            <span className="project__num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t} className="tag tag--light">
                  {t}
                </span>
              ))}
            </div>
            <span className="project__arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <SectionTitle kicker="04 / Skills" c="purple">
        My toolbox
      </SectionTitle>
      <div className="skills">
        {skills.map((g, i) => (
          <div key={g.group} className="card skills__group reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <h3 className={`skills__title bg--${color(i)}`}>{g.group}</h3>
            <div className="skills__items">
              {g.items.map((s) => (
                <span key={s} className="skill">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact__box card card--pink reveal">
        <span className="kicker kicker--yellow">05 / Contact</span>
        <h2 className="contact__title">
          Let&apos;s make
          <br />
          something <span className="hl hl--yellow">awesome</span>
        </h2>
        <p>Have a project, a job offer or just want to say hi? My inbox is always open.</p>
        <div className="hero__cta">
          <a className="btn btn--dark" href={`mailto:${profile.email}`}>
            ✉ {profile.email}
          </a>
          <button className="btn" onClick={copy}>
            {copied ? 'Copied! ✓' : 'Copy email'}
          </button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
      </span>
      <span>Made with React, Vite &amp; lots of color ✦</span>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
