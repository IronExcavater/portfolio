import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Content, defaultContent } from '../data/profile'

const STORAGE_KEY = 'portfolio-content'

interface ContentContextValue {
  content: Content
  setContent: (next: Content) => void
  resetContent: () => void
}

const ContentContext = createContext<ContentContextValue | null>(null)

const mergeContent = (base: Content, incoming: Partial<Content>): Content => {
  return {
    profile: { ...base.profile, ...(incoming.profile ?? {}) },
    projects: Array.isArray(incoming.projects) ? incoming.projects : base.projects,
    experiences: Array.isArray(incoming.experiences) ? incoming.experiences : base.experiences,
    education: Array.isArray(incoming.education) ? incoming.education : base.education,
  }
}

export const ContentProvider = ({ children }: PropsWithChildren) => {
  const [content, setContentState] = useState<Content>(defaultContent)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return
    try {
      const parsed = JSON.parse(stored) as Partial<Content>
      setContentState(mergeContent(defaultContent, parsed))
    } catch {
      setContentState(defaultContent)
    }
  }, [])

  const setContent = useCallback((next: Content) => {
    setContentState(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    }
  }, [])

  const resetContent = useCallback(() => {
    setContentState(defaultContent)
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const value = useMemo(() => ({ content, setContent, resetContent }), [content, setContent, resetContent])

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export const useContent = () => {
  const context = useContext(ContentContext)
  if (!context) {
    throw new Error('useContent must be used within ContentProvider')
  }
  return context
}
