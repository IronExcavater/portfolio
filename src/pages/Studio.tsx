import { useEffect, useMemo, useState } from 'react'
import { useContent } from '../context/ContentContext'
import { Content } from '../data/profile'

const prettyPrint = (value: Content) => JSON.stringify(value, null, 2)

export const Studio = () => {
  const { content, setContent, resetContent } = useContent()
  const [draft, setDraft] = useState(() => prettyPrint(content))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setDraft(prettyPrint(content))
  }, [content])

  const canSave = useMemo(() => draft.trim().length > 0, [draft])

  const handleSave = () => {
    try {
      const parsed = JSON.parse(draft) as Content
      setContent(parsed)
      setError(null)
    } catch (_) {
      setError('JSON is invalid. Fix the error and try again.')
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="glass p-6">
        <h1 className="text-3xl font-semibold">Content Studio</h1>
        <p className="text-sm text-(--color-muted)">
          Update content without redeploying. Changes are stored locally in this browser.
        </p>
      </header>

      <div className="glass flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glass"
            type="button"
            onClick={handleSave}
            disabled={!canSave}
          >
            Save changes
          </button>
          <button
            className="rounded-full border border-white/60 bg-white/50 px-4 py-2 text-sm font-semibold text-(--color-muted) transition hover:-translate-y-0.5 hover:shadow-glass"
            type="button"
            onClick={resetContent}
          >
            Reset to default
          </button>
          {error ? <span className="text-sm text-red-600">{error}</span> : null}
        </div>
        <textarea
          className="min-h-105 w-full rounded-3xl border border-white/60 bg-white/60 p-4 font-mono text-xs leading-6 text-(--color-text) shadow-glass outline-none focus:ring-2 focus:ring-(--color-accent)"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          spellCheck={false}
        />
      </div>
    </div>
  )
}
