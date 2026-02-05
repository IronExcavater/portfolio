import { useEffect } from 'react'
import {
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCake,
  HiOutlineLifebuoy,
  HiOutlineShoppingBag,
} from 'react-icons/hi2'
import { useLocation } from 'react-router-dom'
import { MediaCarousel } from '../components/MediaCarousel'
import { useContent } from '../context/ContentContext'

export const Experience = () => {
  const { content } = useContent()
  const { experiences, education } = content
  const location = useLocation()
  const hashId = location.hash ? location.hash.replace('#', '') : ''

  useEffect(() => {
    if (!hashId) return
    const targetId = hashId.startsWith('exp-') ? hashId : `exp-${hashId}`
    const target = document.getElementById(targetId)
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [hashId])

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

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading">
          <h2 className="text-3xl font-semibold">Work experience</h2>
          <p className="section-subtitle">Hands-on roles that shaped how I build.</p>
        </div>
        <div className="experience-stack">
          {experiences.map((item) => {
            const slug = toSlug(`${item.role}-${item.company}`)
            const slides = item.images ?? [
              '/images/placeholder-1.svg',
              '/images/placeholder-2.svg',
              '/images/placeholder-3.svg',
            ]
            const slideItems = slides.map((src, slideIndex) => ({
              src,
              alt: `${item.role} preview ${slideIndex + 1}`,
            }))
            const description = [item.summary, ...(item.details ?? [])].join(' ')
            const hasCertificates = Boolean(item.certificates && item.certificates.length > 0)

            const experienceCardClass = `card-horizontal card-lift experience-card${
              hasCertificates ? '' : ' experience-card--no-secondary'
            }`

            const skillsPrimary = (
              <div className="card-skills card-skills-primary">
                {item.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            )

            const skillsMedia = (
              <div className="card-skills card-skills-media">
                {item.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            )

            return (
              <div key={`${item.role}-${item.company}`} className="experience-row">
                <article id={`exp-${slug}`} className={experienceCardClass}>
                  <div className="experience-left">
                    <div className="experience-primary">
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
                            <p className="text-sm text-(--color-muted)">{item.location}</p>
                          </div>
                        </div>
                        <p className="card-paragraph">{description}</p>
                      </div>
                      {skillsPrimary}
                    </div>
                    {hasCertificates ? (
                      <div className="experience-secondary">
                        <p className="meta-label">Certificates</p>
                        <ul className="card-list card-list-accent">
                          {item.certificates?.map((cert) => (
                            <li key={cert}>
                              <span>{cert}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                  <div className="experience-media">
                    <MediaCarousel
                      slides={slideItems}
                      ariaLabel={`${item.company} gallery`}
                      className="experience-carousel-frame carousel-inset"
                      variant="tall"
                    />
                    {skillsMedia}
                  </div>
                </article>
                <div className="experience-rail">
                  <span className="experience-rail-dot" aria-hidden />
                  <span className="experience-rail-role">{item.company}</span>
                  <span className="experience-rail-time">{item.timeframe}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2 className="text-3xl font-semibold">Education</h2>
          <p className="section-subtitle">Academic foundation in games development.</p>
        </div>
        <div className="education-stack">
          {education.map((item) => {
            const description = item.details ? item.details.join(' ') : ''
            const hasRecord = Boolean(item.record && item.record.length > 0)
            const educationCardClass = `card-horizontal card-lift education-card${
              hasRecord ? '' : ' education-card--no-secondary'
            }`

            const skillsPrimary = item.skills && item.skills.length > 0 ? (
              <div className="card-skills card-skills-primary">
                {item.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            ) : null

            const skillsMedia = item.skills && item.skills.length > 0 ? (
              <div className="card-skills card-skills-media">
                {item.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            ) : null

            return (
              <div key={item.school} className="education-row">
                <article className={educationCardClass}>
                  <div className="education-left">
                    <div className="education-primary">
                      <div className="card-body">
                        <div className="card-heading">
                          <span className="card-icon" aria-hidden>
                            <HiOutlineAcademicCap className="h-6 w-6" />
                          </span>
                          <div>
                            <p className="meta-label">{item.timeframe}</p>
                            <h3 className="text-lg font-semibold">{item.school}</h3>
                            <p className="text-sm text-(--color-muted)">{item.program}</p>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-(--color-accent)">
                          {item.detail}
                        </p>
                        {description ? <p className="card-paragraph">{description}</p> : null}
                      </div>
                      {skillsPrimary}
                    </div>
                    {hasRecord ? (
                      <div className="education-record">
                        <p className="meta-label">Academic record</p>
                        <ul className="card-list card-list-accent">
                          {item.record?.map((detail) => (
                            <li key={detail}>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                  <div className="education-media">
                    <MediaCarousel
                      slides={[
                        { src: '/images/placeholder-1.svg', alt: `${item.school} campus` },
                        { src: '/images/placeholder-2.svg', alt: `${item.school} studio` },
                        { src: '/images/placeholder-3.svg', alt: `${item.school} work` },
                      ]}
                      ariaLabel={`${item.school} highlights`}
                      className="education-carousel-frame carousel-inset"
                      variant="tall"
                    />
                    {skillsMedia}
                  </div>
                </article>
                <div className="education-rail">
                  <span className="education-rail-dot" aria-hidden />
                  <span className="experience-rail-role">{item.school}</span>
                  <span className="experience-rail-time">{item.timeframe}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
