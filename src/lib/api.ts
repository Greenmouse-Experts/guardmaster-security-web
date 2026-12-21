import axios, { isAxiosError } from 'axios'
import { useAuthStore } from '#/stores/auth'

export function createApiClient(baseUrl: string, getToken?: () => string | undefined) {
  const client = axios.create({
    baseURL: baseUrl,
    timeout: 15_000,
    headers: { 'Content-Type': 'application/json' },
  })

  client.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
      const token = getToken?.()
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  })

  return client
}

export function getApiErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; errors?: Record<string, string | { message?: string }> }
      | undefined
    const fieldErrors = data?.errors
      ? Object.values(data.errors)
          .map((v) => (typeof v === 'string' ? v : v?.message))
          .filter((m): m is string => Boolean(m))
      : []
    if (fieldErrors.length > 0) return fieldErrors.join(' ')
    return data?.message || error.message
  }
  if (error instanceof Error) return error.message
  return 'Something went wrong. Please try again.'
}

export const api = createApiClient(
  import.meta.env.VITE_API_URL ?? 'http://localhost:8090',
  () => useAuthStore.getState().token || undefined,
)
