import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/profile'
import { MediaCarousel } from './MediaCarousel'

interface ProjectCardProps {
  id?: string
  project: Project
  linkTo?: string
  showYear?: boolean
  linkScope?: 'card' | 'text'
}

export const ProjectCard = ({
  id,
  project,
  linkTo,
  showYear = true,
  linkScope = 'text',
}: ProjectCardProps) => {
  const cardClasses = 'card-vertical card-lift'
  const isCardLink = Boolean(linkTo && linkScope === 'card')

  const slides = useMemo(
    () => project.images ?? ['Preview A', 'Preview B', 'Preview C'],
    [project.images],
  )
  const placeholderSlides = useMemo(
    () => ['/images/placeholder-1.svg', '/images/placeholder-2.svg', '/images/placeholder-3.svg'],
    [],
  )
  const slideItems = useMemo(
    () =>
      slides.map((label, index) => {
        const isAsset = label.includes('/') || label.includes('.')
        const src = isAsset ? label : placeholderSlides[index % placeholderSlides.length]
        return {
          label: isAsset ? undefined : label,
          src,
          alt: `${project.title} preview ${index + 1}`,
        }
      }),
    [slides, placeholderSlides, project.title],
  )

  const isExternal = linkTo?.startsWith('http') || linkTo?.startsWith('mailto:')
  const isHash = linkTo?.startsWith('#')

  const description = [project.summary, ...project.details].join(' ')

  const textBlock = (
    <div className="project-text">
      <div>
        <h3 className="text-lg font-semibold">{project.title}</h3>
        {showYear && project.year ? <p className="meta-label">{project.year}</p> : null}
      </div>
      <p className="card-paragraph">{description}</p>
    </div>
  )

  const linkBlock =
    linkTo && !isCardLink ? (
      isExternal || isHash ? (
        <a
          href={linkTo}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="project-link"
        >
          {textBlock}
        </a>
      ) : (
        <Link to={linkTo} className="project-link">
          {textBlock}
        </Link>
      )
    ) : (
      textBlock
    )

  const CardContent = (
    <>
      <MediaCarousel
        slides={slideItems}
        ariaLabel={`${project.title} gallery`}
        className="card-media-frame"
        variant="default"
      />
      <div className="card-body">
        {linkBlock}
        {project.awards && project.awards.length > 0 ? (
          <div className="flex flex-col gap-2">
            <p className="meta-label">Awards</p>
            <ul className="card-list card-list-accent">
              {project.awards.map((award) => {
                const text = typeof award === 'string' ? award : award.label
                const href = typeof award === 'string' ? undefined : award.url
                return (
                  <li key={text}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {text}
                      </a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
        <div className="card-skills">
          {project.skills.map((skill) => (
            <span key={skill} className="chip">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </>
  )

  if (isCardLink) {
    if (isExternal || isHash) {
      return (
        <a
          href={linkTo}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="card-link"
        >
          <article id={id} className={cardClasses}>
            {CardContent}
          </article>
        </a>
      )
    }

    return (
      <Link to={linkTo!} className="card-link">
        <article id={id} className={cardClasses}>
          {CardContent}
        </article>
      </Link>
    )
  }

  return (
    <article id={id} className={cardClasses}>
      {CardContent}
    </article>
  )
}
