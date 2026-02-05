import { useEffect, useState } from 'react'

interface RepoData {
  stargazers_count: number
  forks_count: number
  updated_at: string
}

const isRepoData = (value: unknown): value is RepoData => {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return (
    typeof record.stargazers_count === 'number' &&
    typeof record.forks_count === 'number' &&
    typeof record.updated_at === 'string'
  )
}

interface GitHubRepoWidgetProps {
  repo: string
}

export const GitHubRepoWidget = ({ repo }: GitHubRepoWidgetProps) => {
  const [data, setData] = useState<RepoData | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!repo) return
    const controller = new AbortController()

    fetch(`https://api.github.com/repos/${repo}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub error'))))
      .then((json) => {
        if (!isRepoData(json)) {
          throw new Error('Invalid repo payload')
        }
        setData({
          stargazers_count: json.stargazers_count,
          forks_count: json.forks_count,
          updated_at: json.updated_at,
        })
      })
      .catch(() => setError(true))

    return () => controller.abort()
  }, [repo])

  if (error || !repo) {
    return null
  }

  const updated = data
    ? new Intl.DateTimeFormat('en-AU', { month: 'short', year: 'numeric' }).format(
        new Date(data.updated_at),
      )
    : '—'

  return (
    <div className="github-repo-grid mt-3 grid grid-cols-3 gap-3 rounded-2xl border border-white/60 bg-white/55 p-3 text-xs text-[var(--color-muted)]">
      <div>
        <p className="text-sm font-semibold text-[var(--color-text)]">
          {data?.stargazers_count ?? '—'}
        </p>
        <p>Stars</p>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-text)]">
          {data?.forks_count ?? '—'}
        </p>
        <p>Forks</p>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-text)]">{updated}</p>
        <p>Updated</p>
      </div>
    </div>
  )
}
