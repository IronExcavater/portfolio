import { useEffect, useState } from 'react'
import { useContent } from '../context/ContentContext'

interface GitHubData {
  public_repos: number
  followers: number
  following: number
}

const isGitHubData = (value: unknown): value is GitHubData => {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return (
    typeof record.public_repos === 'number' &&
    typeof record.followers === 'number' &&
    typeof record.following === 'number'
  )
}

export const GitHubStats = () => {
  const { content } = useContent()
  const username = content.profile.githubUsername
  const [data, setData] = useState<GitHubData | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!username) return
    const controller = new AbortController()

    fetch(`https://api.github.com/users/${username}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub error'))))
      .then((json) => {
        if (!isGitHubData(json)) {
          throw new Error('Invalid GitHub payload')
        }
        setData({
          public_repos: json.public_repos,
          followers: json.followers,
          following: json.following,
        })
      })
      .catch(() => setError(true))

    return () => controller.abort()
  }, [username])

  if (error || !username) {
    return null
  }

  return (
    <div className="glass p-5">
      <p className="meta-label">GitHub</p>
      <div className="github-stats-grid mt-3 grid grid-cols-3 gap-3">
        <div>
          <p className="text-lg font-semibold">{data?.public_repos ?? '—'}</p>
          <p className="text-xs text-(--color-muted)">Repos</p>
        </div>
        <div>
          <p className="text-lg font-semibold">{data?.followers ?? '—'}</p>
          <p className="text-xs text-(--color-muted)">Followers</p>
        </div>
        <div>
          <p className="text-lg font-semibold">{data?.following ?? '—'}</p>
          <p className="text-xs text-(--color-muted)">Following</p>
        </div>
      </div>
    </div>
  )
}
