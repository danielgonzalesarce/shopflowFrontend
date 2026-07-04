const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'

export function getGoogleAuthUrl(redirect = '/') {
  const params = new URLSearchParams({ redirect })
  return `${API_URL}/auth/google?${params}`
}

export function getGitHubAuthUrl(redirect = '/') {
  const params = new URLSearchParams({ redirect })
  return `${API_URL}/auth/github?${params}`
}

export async function fetchOAuthStatus(): Promise<{
  google: boolean
  github: boolean
  dbReady: boolean
  dbConnected: boolean
  migrationReady: boolean
  reason: 'connection' | 'migration' | 'unknown' | null
  detail: string | null
}> {
  const fallback: Awaited<ReturnType<typeof fetchOAuthStatus>> = {
    google: false,
    github: false,
    dbReady: false,
    dbConnected: false,
    migrationReady: false,
    reason: null,
    detail: null
  }

  try {
    const res = await fetch(`${API_URL}/auth/oauth/status`, { cache: 'no-store' })
    if (!res.ok) return fallback
    const json = await res.json()
    return json.data ?? fallback
  } catch {
    return { ...fallback, reason: 'connection' as const }
  }
}
