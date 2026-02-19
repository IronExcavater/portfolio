import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ProjectCard } from '../components/ProjectCard'
import { useContent } from '../context/ContentContext'

export const Projects = () => {
  const { content } = useContent()
  const { projects } = content
  const location = useLocation()
  const hashSlug = location.hash ? location.hash.replace('#', '') : ''

  useEffect(() => {
    if (!hashSlug) return
    const targetId = hashSlug.startsWith('proj-') ? hashSlug : `proj-${hashSlug}`
    const target = document.getElementById(targetId)
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [hashSlug])

  return (
    <div className="page">
      <section className="section">
        <header className="section-heading">
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">Games, tools, and experiments I’ve built end to end.</p>
        </header>

        <div className="project-grid">
          {projects.map((project) => {
            const link = project.repo ? `https://github.com/${project.repo}` : project.url

            return (
              <ProjectCard
                key={project.slug}
                id={`proj-${project.slug}`}
                project={project}
                linkTo={link}
                linkScope="text"
              />
            )
          })}
        </div>
      </section>
    </div>
  )
}
