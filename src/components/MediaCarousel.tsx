import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

export interface CarouselSlide {
  src: string
  label?: string
  alt?: string
}

interface MediaCarouselProps {
  slides: CarouselSlide[]
  ariaLabel?: string
  autoScroll?: boolean
  interval?: number
  className?: string
  variant?: 'default' | 'compact' | 'tall'
}

export const MediaCarousel = ({
  slides,
  ariaLabel,
  autoScroll = true,
  interval = 5200,
  className = '',
  variant = 'default',
}: MediaCarouselProps) => {
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const indexRef = useRef(0)
  const directionRef = useRef<1 | -1>(1)
  const snapLockRef = useRef(false)
  const snapTimeoutRef = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const hasMultiple = slides.length > 1

  const updateGutter = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const slide = viewport.querySelector<HTMLElement>('[data-carousel-slide]')
    if (!slide) return
    const gutter = Math.max(0, (viewport.clientWidth - slide.clientWidth) / 2)
    viewport.style.setProperty('--carousel-gutter', `${Math.round(gutter)}px`)
  }, [])

  const frameClassName = useMemo(
    () => `carousel-frame ${className}`.trim(),
    [className],
  )

  const setCurrentIndex = useCallback((value: number) => {
    indexRef.current = value
    setIndex(value)
  }, [])

  const scrollToIndex = useCallback(
    (nextIndex: number) => {
      const viewport = viewportRef.current
      if (!viewport) return
      const bounded = Math.max(0, Math.min(nextIndex, slides.length - 1))
      const slidesList = viewport.querySelectorAll<HTMLElement>('[data-carousel-slide]')
      const slide = slidesList[bounded]
      if (!slide) return
      const offset =
        slide.offsetLeft + slide.clientWidth / 2 - viewport.clientWidth / 2
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
      const nextOffset = Math.min(Math.max(offset, 0), maxScroll)

      if (snapTimeoutRef.current) {
        window.clearTimeout(snapTimeoutRef.current)
      }
      snapLockRef.current = true
    viewport.scrollTo({ left: Math.round(nextOffset), behavior: 'smooth' })
    setCurrentIndex(bounded)
    snapTimeoutRef.current = window.setTimeout(() => {
      snapLockRef.current = false
      }, 520)
    },
    [setCurrentIndex, slides.length],
  )

  const handlePrev = useCallback(() => {
    if (indexRef.current <= 0) return
    directionRef.current = -1
    scrollToIndex(indexRef.current - 1)
  }, [scrollToIndex])

  const handleNext = useCallback(() => {
    if (indexRef.current >= slides.length - 1) return
    directionRef.current = 1
    scrollToIndex(indexRef.current + 1)
  }, [scrollToIndex, slides.length])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    updateGutter()

    const handleScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null
        if (snapLockRef.current) return
        const slides = Array.from(
          viewport.querySelectorAll<HTMLElement>('[data-carousel-slide]'),
        )
        if (!slides.length) return
        const viewportRect = viewport.getBoundingClientRect()
        const viewportCenter = viewportRect.left + viewportRect.width / 2
        let nextIndex = indexRef.current
        let nearest = Number.POSITIVE_INFINITY
        const maxScroll = viewport.scrollWidth - viewport.clientWidth
        if (maxScroll > 0) {
          if (viewport.scrollLeft <= 2) {
            nextIndex = 0
          } else if (viewport.scrollLeft >= maxScroll - 2) {
            nextIndex = slides.length - 1
          }
        }
        slides.forEach((slide, slideIndex) => {
          const rect = slide.getBoundingClientRect()
          const center = rect.left + rect.width / 2
          const distance = Math.abs(center - viewportCenter)
          if (distance < nearest) {
            nearest = distance
            nextIndex = slideIndex
          }
        })
        if (nextIndex !== indexRef.current) {
          setCurrentIndex(nextIndex)
        }
      })
    }

    viewport.addEventListener('scroll', handleScroll, { passive: true })
    return () => viewport.removeEventListener('scroll', handleScroll)
  }, [setCurrentIndex])

  useEffect(() => {
    if (!autoScroll || !hasMultiple) return
    if (paused) return
    if (typeof window !== 'undefined') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
      if (prefersReduced.matches) return
    }

    const id = window.setInterval(() => {
      if (indexRef.current >= slides.length - 1) {
        directionRef.current = -1
      } else if (indexRef.current <= 0) {
        directionRef.current = 1
      }
      const nextIndex = indexRef.current + directionRef.current
      scrollToIndex(nextIndex)
    }, interval)

    return () => window.clearInterval(id)
  }, [autoScroll, hasMultiple, interval, paused, scrollToIndex, slides.length])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleResize = () => {
      updateGutter()
      scrollToIndex(indexRef.current)
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (snapTimeoutRef.current) {
        window.clearTimeout(snapTimeoutRef.current)
      }
    }
  }, [scrollToIndex, updateGutter])

  useEffect(() => {
    updateGutter()
  }, [slides.length, updateGutter])

  return (
    <div
      className={frameClassName}
      data-variant={variant}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="carousel-mask">
        <div ref={viewportRef} className="carousel-viewport" aria-label={ariaLabel}>
          <ul className="carousel-track">
            <li className="carousel-spacer" aria-hidden="true" />
            {slides.map((slide, slideIndex) => (
              <li key={`${slide.src}-${slideIndex}`} className="carousel-slide" data-carousel-slide>
                <img src={slide.src} alt={slide.alt ?? ''} loading="lazy" />
                {slide.label ? <span className="carousel-label">{slide.label}</span> : null}
              </li>
            ))}
            <li className="carousel-spacer" aria-hidden="true" />
          </ul>
        </div>
      </div>
      {hasMultiple ? (
        <>
          <button
            type="button"
            className="carousel-control carousel-control-prev"
            onClick={handlePrev}
            aria-label="Previous slide"
            disabled={index === 0}
          >
            <HiChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="carousel-control carousel-control-next"
            onClick={handleNext}
            aria-label="Next slide"
            disabled={index === slides.length - 1}
          >
            <HiChevronRight className="h-5 w-5" />
          </button>
          <div className="carousel-indicators" role="tablist" aria-label="Carousel slides">
            {slides.map((_, dotIndex) => (
              <button
                key={`dot-${dotIndex}`}
                type="button"
                className={`carousel-indicator ${dotIndex === index ? 'is-active' : ''}`}
                onClick={() => scrollToIndex(dotIndex)}
                aria-label={`Go to slide ${dotIndex + 1}`}
                aria-current={dotIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
