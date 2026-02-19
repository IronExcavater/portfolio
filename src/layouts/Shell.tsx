import { PropsWithChildren, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaGithub, FaItchIo, FaLinkedin } from 'react-icons/fa6'
import { HiOutlineMail } from 'react-icons/hi'
import { HiArrowDownTray, HiArrowUp } from 'react-icons/hi2'
import { NavLink, useLocation } from 'react-router-dom'
import { Tooltip, TooltipProvider } from '../components/Tooltip'
import { useContent } from '../context/ContentContext'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
]

export const Shell = ({ children }: PropsWithChildren) => {
  const { content } = useContent()
  const { profile } = content
  const location = useLocation()
  const navRef = useRef<HTMLDivElement | null>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const [indicatorReady, setIndicatorReady] = useState(false)
  const [indicatorVisible, setIndicatorVisible] = useState(false)
  const initialPath = useRef(location.pathname)
  const allowAnimation = useRef(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const lastIsDesktop = useRef<boolean | null>(null)
  const scrollTimeout = useRef<number | null>(null)
  const scrollbarRef = useRef<HTMLDivElement | null>(null)
  const thumbRef = useRef<HTMLDivElement | null>(null)
  const dragState = useRef({ dragging: false, startY: 0, startScroll: 0 })
  const dropdownRef = useRef<HTMLDetailsElement | null>(null)

  const currentRole = content.experiences.find((item) => item.current)
  const subtitle = currentRole
    ? `${currentRole.role} \u00b7 ${currentRole.company}`
    : 'Open to work'

  const socialLinks = [
    {
      label: 'Email',
      href: `mailto:${profile.email}`,
      icon: <HiOutlineMail className="h-5 w-5" />,
    },
    {
      label: 'LinkedIn',
      href: profile.links.linkedin,
      icon: <FaLinkedin className="h-5 w-5" />,
    },
    {
      label: 'GitHub',
      href: profile.links.github,
      icon: <FaGithub className="h-5 w-5" />,
    },
    {
      label: 'Itch.io',
      href: profile.links.itch,
      icon: <FaItchIo className="h-5 w-5" />,
    },
  ]

  const footerLinks = socialLinks.filter((link) => link.label !== 'Email')

  const isExternalLink = (href: string) => href.startsWith('http') || href.startsWith('mailto:')

  const updateIndicator = () => {
    if (!navRef.current) return
    const active = navRef.current.querySelector('[aria-current="page"]')
    if (!active) return
    const navRect = navRef.current.getBoundingClientRect()
    const activeRect = active.getBoundingClientRect()
    setIndicator({
      left: activeRect.left - navRect.left,
      width: activeRect.width,
    })
  }

  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      updateIndicator()
      if (location.pathname !== initialPath.current) {
        allowAnimation.current = true
      }
      setIndicatorReady(allowAnimation.current)
      setIndicatorVisible(true)
    })
  }, [location.pathname])

  useEffect(() => {
    const handleResize = () => updateIndicator()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const media = window.matchMedia('(min-width: 901px)')
    const handleBreakpoint = () => {
      const isDesktop = media.matches
      if (lastIsDesktop.current === null) {
        lastIsDesktop.current = isDesktop
        return
      }
      if (lastIsDesktop.current !== isDesktop) {
        lastIsDesktop.current = isDesktop
        allowAnimation.current = false
        setIndicatorReady(false)
        requestAnimationFrame(() => {
          updateIndicator()
          setIndicatorVisible(true)
          requestAnimationFrame(() => {
            allowAnimation.current = true
            setIndicatorReady(true)
          })
        })
      }
    }
    handleBreakpoint()
    media.addEventListener('change', handleBreakpoint)
    return () => media.removeEventListener('change', handleBreakpoint)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const dropdown = dropdownRef.current
      if (!dropdown?.open) return
      if (!dropdown.contains(event.target as Node)) {
        dropdown.open = false
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const dropdown = dropdownRef.current
      if (dropdown?.open) {
        dropdown.open = false
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320)
      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }
    }
  }, [])

  useEffect(() => {
    const scrollbar = scrollbarRef.current
    const thumb = thumbRef.current
    if (!scrollbar || !thumb) return

    const updateThumb = () => {
      const doc = document.documentElement
      const scrollHeight = doc.scrollHeight
      const clientHeight = doc.clientHeight
      const maxScroll = scrollHeight - clientHeight
      const trackHeight = scrollbar.clientHeight
      if (maxScroll <= 0 || trackHeight <= 0) {
        scrollbar.classList.add('is-hidden')
        return
      }
      scrollbar.classList.remove('is-hidden')
      const thumbHeight = Math.max((clientHeight / scrollHeight) * trackHeight, 56)
      const maxThumbTop = trackHeight - thumbHeight
      const scrollTop = doc.scrollTop || document.body.scrollTop
      const thumbTop = maxThumbTop * (scrollTop / maxScroll)
      thumb.style.height = `${thumbHeight}px`
      thumb.style.transform = `translateY(${thumbTop}px)`
    }

    const revealScrollbar = () => {
      scrollbar.classList.remove('is-hidden')
      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }
      scrollTimeout.current = window.setTimeout(() => {
        scrollbar.classList.add('is-hidden')
      }, 1200)
    }

    const handleResize = () => {
      updateThumb()
      revealScrollbar()
    }

    const handleScroll = () => {
      updateThumb()
      revealScrollbar()
    }

    const handleMouseMove = (event: MouseEvent) => {
      const edgeThreshold = 100
      if (window.innerWidth - event.clientX <= edgeThreshold) {
        revealScrollbar()
      }
    }

    const handleMouseEnter = () => {
      scrollbar.classList.remove('is-hidden')
      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }
    }

    const handleMouseLeave = () => {
      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current)
      }
      scrollTimeout.current = window.setTimeout(() => {
        scrollbar.classList.add('is-hidden')
      }, 800)
    }

    const handleTrackClick = (event: MouseEvent) => {
      if (event.target === thumb) return
      const doc = document.documentElement
      const scrollHeight = doc.scrollHeight
      const clientHeight = doc.clientHeight
      const maxScroll = scrollHeight - clientHeight
      if (maxScroll <= 0) return
      const rect = scrollbar.getBoundingClientRect()
      const clickY = event.clientY - rect.top
      const thumbHeight = thumb.getBoundingClientRect().height
      const maxThumbTop = rect.height - thumbHeight
      const nextThumbTop = Math.min(Math.max(clickY - thumbHeight / 2, 0), maxThumbTop)
      const nextScroll = (nextThumbTop / maxThumbTop) * maxScroll
      window.scrollTo({ top: nextScroll, behavior: 'smooth' })
    }

    const handleThumbDown = (event: MouseEvent) => {
      event.preventDefault()
      dragState.current = {
        dragging: true,
        startY: event.clientY,
        startScroll: window.scrollY,
      }
      document.body.classList.add('is-dragging')
      window.addEventListener('mousemove', handleThumbMove)
      window.addEventListener('mouseup', handleThumbUp)
    }

    const handleThumbMove = (event: MouseEvent) => {
      if (!dragState.current.dragging) return
      const doc = document.documentElement
      const scrollHeight = doc.scrollHeight
      const clientHeight = doc.clientHeight
      const maxScroll = scrollHeight - clientHeight
      if (maxScroll <= 0) return
      const rect = scrollbar.getBoundingClientRect()
      const thumbHeight = thumb.getBoundingClientRect().height
      const maxThumbTop = rect.height - thumbHeight
      const delta = event.clientY - dragState.current.startY
      const scrollDelta = (delta / maxThumbTop) * maxScroll
      window.scrollTo({ top: dragState.current.startScroll + scrollDelta, behavior: 'auto' })
    }

    const handleThumbUp = () => {
      dragState.current.dragging = false
      document.body.classList.remove('is-dragging')
      window.removeEventListener('mousemove', handleThumbMove)
      window.removeEventListener('mouseup', handleThumbUp)
    }

    updateThumb()
    revealScrollbar()
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove)
    scrollbar.addEventListener('mousedown', handleTrackClick)
    scrollbar.addEventListener('mouseenter', handleMouseEnter)
    scrollbar.addEventListener('mouseleave', handleMouseLeave)
    thumb.addEventListener('mousedown', handleThumbDown)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      scrollbar.removeEventListener('mousedown', handleTrackClick)
      scrollbar.removeEventListener('mouseenter', handleMouseEnter)
      scrollbar.removeEventListener('mouseleave', handleMouseLeave)
      thumb.removeEventListener('mousedown', handleThumbDown)
      window.removeEventListener('mousemove', handleThumbMove)
      window.removeEventListener('mouseup', handleThumbUp)
    }
  }, [])

  return (
    <TooltipProvider delayDuration={120} skipDelayDuration={900}>
      <div className="shell">
        <div className="animated-bg" aria-hidden="true" />
        <header className="topbar">
          <div className="brand">
            <span className="text-base font-semibold tracking-tight">{profile.name}</span>
            <span className="brand-subtitle">{subtitle}</span>
          </div>
          <div className="nav-segmented" ref={navRef}>
            <span
              className="nav-indicator"
              style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
              data-ready={indicatorReady}
              data-visible={indicatorVisible}
            />
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            <a href="/resume.pdf" className="nav-download" download>
              <HiArrowDownTray className="h-5 w-5" />
              <span>Resume</span>
            </a>
            <div className="nav-actions-icons">
              {socialLinks.map((link) => (
                <Tooltip key={link.label} label={link.label}>
                  <a
                    href={link.href}
                    className="icon-button"
                    aria-label={link.label}
                    target={isExternalLink(link.href) ? '_blank' : undefined}
                    rel={isExternalLink(link.href) ? 'noopener noreferrer' : undefined}
                  >
                    {link.icon}
                  </a>
                </Tooltip>
              ))}
            </div>
            <details className="nav-actions-dropdown" ref={dropdownRef}>
              <summary className="nav-actions-trigger">
                <span>Contact</span>
                <HiOutlineMail className="h-5 w-5" />
              </summary>
              <div className="nav-actions-menu">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isExternalLink(link.href) ? '_blank' : undefined}
                    rel={isExternalLink(link.href) ? 'noopener noreferrer' : undefined}
                    className="nav-actions-link"
                    onClick={() => {
                      if (dropdownRef.current) dropdownRef.current.open = false
                    }}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                ))}
                <a
                  href="/resume.pdf"
                  className="nav-actions-link nav-actions-resume"
                  download
                  onClick={() => {
                    if (dropdownRef.current) dropdownRef.current.open = false
                  }}
                >
                  <HiArrowDownTray className="h-5 w-5" />
                  <span>Resume</span>
                </a>
              </div>
            </details>
          </div>
        </header>
        <main className="content">
          <div key={location.pathname} className="page-transition">
            {children}
          </div>
        </main>
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-title">{profile.name}</span>
              <p className="footer-note">{subtitle}</p>
            </div>
            <div className="footer-group">
              <p className="meta-label">Navigate</p>
              <div className="footer-inline">
                {navItems.map((item) => (
                  <NavLink key={item.to} to={item.to} className="footer-link">
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
            <div className="footer-group">
              <p className="meta-label">Contact</p>
              <div className="footer-inline">
                <a
                  href={`mailto:${profile.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {profile.email}
                </a>
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isExternalLink(link.href) ? '_blank' : undefined}
                    rel={isExternalLink(link.href) ? 'noopener noreferrer' : undefined}
                    className="footer-link"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
        <button
          type="button"
          className={`scroll-top ${showScrollTop ? 'scroll-top--visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <HiArrowUp className="h-5 w-5" />
        </button>
        <div className="custom-scrollbar is-hidden" ref={scrollbarRef} aria-hidden="true">
          <div className="custom-scrollbar__thumb" ref={thumbRef} />
        </div>
      </div>
    </TooltipProvider>
  )
}
