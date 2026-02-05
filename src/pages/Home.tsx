import { useEffect, useMemo, useRef, useState } from 'react'
import {
  HiArrowRight,
  HiOutlineBriefcase,
  HiOutlineCake,
  HiOutlineLifebuoy,
  HiOutlineShoppingBag,
} from 'react-icons/hi2'
import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/ProjectCard'
import { useContent } from '../context/ContentContext'

const useLocalTime = () => {
  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat('en-AU', {
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      }),
    [],
  )
  const [time, setTime] = useState(() => formatter.format(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(formatter.format(new Date())), 1000)
    return () => clearInterval(id)
  }, [formatter])

  return time
}

export const Home = () => {
  const { content } = useContent()
  const { profile, experiences, projects } = content
  const time = useLocalTime()
  const heroRef = useRef<HTMLElement | null>(null)
  const [showScrollHint, setShowScrollHint] = useState(false)
  const currentRole = experiences.find((item) => item.current) ?? experiences[0]
  const featured = projects.filter((project) => project.featured)

  const toSlug = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const experienceIcon = (role: string) => {
    const lower = role.toLowerCase()
    if (lower.includes('lifesaver')) return <HiOutlineLifebuoy className="h-6 w-6" />
    if (lower.includes('kitchen')) return <HiOutlineCake className="h-6 w-6" />
    if (lower.includes('replenishment')) return <HiOutlineShoppingBag className="h-6 w-6" />
    return <HiOutlineBriefcase className="h-6 w-6" />
  }

  const handleScrollHint = () => {
    const target = document.getElementById('projects')
    if (!target) return
    const topbar = document.querySelector('.topbar') as HTMLElement | null
    const offset = (topbar?.offsetHeight ?? 0) + 24
    const targetTop = target.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  useEffect(() => {
    const updateScrollHint = () => {
      const hero = heroRef.current
      if (!hero) return
      const heroHeight = hero.getBoundingClientRect().height
      const viewportHeight = window.innerHeight || 0
      if (!viewportHeight) {
        setShowScrollHint(false)
        return
      }
      const topbar = document.querySelector('.topbar') as HTMLElement | null
      const offset = (topbar?.offsetHeight ?? 0) + 32
      const availableHeight = Math.max(viewportHeight - offset, 0)
      const threshold = Math.max(40, availableHeight * 0.08)
      const delta = Math.abs(heroHeight - availableHeight)
      setShowScrollHint(delta <= threshold)
    }

    updateScrollHint()
    const raf = window.requestAnimationFrame(updateScrollHint)
    window.addEventListener('resize', updateScrollHint)
    return () => {
      window.removeEventListener('resize', updateScrollHint)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="page">
      <section className="hero-section" ref={heroRef}>
        <div className="hero">
          <div className="hero-left">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.32em] text-(--color-muted) uppercase">
                Software + Games
              </p>
              <h1 className="hero-title">{profile.name}</h1>
              <p className="lead">
                I build digital spaces that feel calm, tactile, and alive — from movement-heavy games
                to tools that invite people to stay a while.
              </p>
              <p className="max-w-[58ch] text-(--color-muted)">
                I care about detail, rhythm, and the way systems soften the longer you interact with
                them. Home for me is the coast, long walks, and quiet focus.
              </p>
            </div>
            <div className="meta-row">
              <div className="meta-item">
                <span className="meta-dot" />
                <span>{profile.location}</span>
              </div>
              <div className="meta-item">
                <span className="meta-dot" />
                <span>{time}</span>
              </div>
              <div className="meta-item">
                <span className="meta-dot" />
                <span>
                  {currentRole
                    ? `${currentRole.role} \u00b7 ${currentRole.company}`
                    : 'Open to work'}
                </span>
              </div>
            </div>

          </div>
          <div className="hero-right">
            <div className="hero-portrait" />
          </div>
        </div>
        {showScrollHint ? (
          <button type="button" className="scroll-hint" onClick={handleScrollHint}>
            <span className="scroll-hint-arrow" aria-hidden />
            Scroll down
          </button>
        ) : null}
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <h2 className="section-title">Selected projects</h2>
          <p className="section-subtitle">
            Projects I’ve built with clear systems and careful detail.
          </p>
        </div>
        <div className="project-grid">
          {featured.map((project) => {
            const link = project.repo ? `https://github.com/${project.repo}` : undefined
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                linkTo={link}
                linkScope="text"
              />
            )
          })}
        </div>
        <div className="flex justify-end">
          <Link className="view-all-link" to="/projects">
            View all projects <HiArrowRight className="inline h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2 className="section-title">Experience highlights</h2>
          <p className="section-subtitle">
            Roles that shaped how I work with people and systems.
          </p>
        </div>
        <div className="list-grid">
          {experiences.slice(0, 2).map((item) => {
            const slug = toSlug(`${item.role}-${item.company}`)
            return (
              <Link
                key={item.role}
                to={`/experience#exp-${slug}`}
                className="card-horizontal card-lift"
              >
                <div className="card-body">
                  <div className="card-heading">
                    <span className="card-icon" aria-hidden>
                      {item.icon ? (
                        <img src={item.icon} alt={`${item.company} logo`} />
                      ) : (
                        experienceIcon(item.role)
                      )}
                    </span>
                    <div>
                      <p className="meta-label">{item.timeframe}</p>
                      <h3 className="text-lg font-semibold">
                        {item.role} {' \u00b7 '} {item.company}
                      </h3>
                      <p className="text-sm text-(--color-muted)">
                        {[item.summary, item.details?.[0]].filter(Boolean).join(' ')}
                      </p>
                    </div>
                  </div>
                  <div className="card-skills">
                    {item.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
        <div className="flex justify-end">
          <Link className="view-all-link" to="/experience">
            View full experience <HiArrowRight className="inline h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}

