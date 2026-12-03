// One fetch wrapper for every feature. Adds the anonymous token, handles offline.
// The token is created on first use (POST /api/auth/anonymous) and kept in encrypted storage.
import { secureGet, secureSet } from '../storage/secure'
import { on } from '../events'

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export class Offline extends Error {
  constructor() {
    super('No connection')
  }
}

let tokenPromise: Promise<string> | null = null
on('app.locked', () => {
  tokenPromise = null // forget the token in memory on lock / quick exit
})

export async function token(): Promise<string> {
  if (!tokenPromise) {
    tokenPromise = (async () => {
      const saved = await secureGet<string>('api:token')
      if (saved) return saved
      const res = await raw<{ token: string }>('POST', '/api/auth/anonymous')
      await secureSet('api:token', res.token)
      return res.token
    })().catch((e) => {
      tokenPromise = null
      throw e
    })
  }
  return tokenPromise
}

async function raw<T>(method: string, path: string, body?: unknown, auth?: string): Promise<T> {
  if (!navigator.onLine) throw new Offline()
  let res: Response
  try {
    res = await fetch(path, {
      method,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Offline()
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(res.status, (data as { error?: string }).error ?? res.statusText)
  return data as T
}

/** Signed-in request as the anonymous survivor. */
export async function api<T>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<T> {
  return raw<T>(method, path, body, await token())
}

/** Request that needs no sign-in (directory, crisis status). */
export function publicApi<T>(path: string): Promise<T> {
  return raw<T>('GET', path)
}

/** Live events (Server-Sent Events). EventSource cannot send headers, so the token goes in the query. */
export async function events(path: string, onEvent: (type: string, data: unknown) => void, types: string[]): Promise<() => void> {
  const es = new EventSource(`${path}?token=${encodeURIComponent(await token())}`)
  for (const type of types) {
    es.addEventListener(type, (e) => onEvent(type, JSON.parse((e as MessageEvent).data)))
  }
  return () => es.close()
}
