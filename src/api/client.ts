import axios from 'axios'
import { endSession, useAuthStore } from '#/stores/auth'

export function createApiClient(
  baseURL: string,
  getToken?: () => string | undefined,
) {
  const client = axios.create({
    baseURL,
    timeout: 15_000,
    headers: { 'Content-Type': 'application/json' },
  })

  // Token is read lazily in the browser only (SSR-safe: no localStorage on server).
  client.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
      const token = getToken?.()
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  })

  // A 401 on a non-auth endpoint means the stored session is dead — clear it so
  // RequireAuth can redirect to login instead of looping on broken queries.
  client.interceptors.response.use(undefined, (error) => {
    if (
      typeof window !== 'undefined' &&
      axios.isAxiosError(error) &&
      error.response?.status === 401
    ) {
      const url = error.config?.url ?? ''
      if (!url.includes('/auth/login') && !url.includes('/auth/refresh')) {
        endSession()
      }
    }
    return Promise.reject(error)
  })

  return client
}

export const apiClient = createApiClient(
  // Live backend probed 2026-12-21; override with VITE_API_URL=http://localhost:8090 for a local backend.
  import.meta.env.VITE_API_URL ?? 'https://guardmaster-security-api.onrender.com',
  () => useAuthStore.getState().token || undefined,
)

/** Backwards-compatible alias for the pre-`src/api` client in `src/lib/api.ts`. */
export const api = apiClient
