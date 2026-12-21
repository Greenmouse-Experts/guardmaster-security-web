import { create } from 'zustand'

export type UserRole = 'client' | 'guard' | 'admin' | 'super_admin'

export interface AuthUser {
  id: string
  email?: string
  role?: UserRole | string
  /** Granular admin permissions from the API (spec §2.2). When present,
   *  permission-aware navigation hides items the user cannot access;
   *  undefined means "not supplied yet" (dev scaffold shows all items). */
  permissions?: string[]
  [key: string]: unknown
}

interface AuthState {
  token: string
  refreshToken: string
  user: AuthUser | null
  isValid: boolean
  ready: boolean
  setSession: (s: { token: string; refreshToken?: string; user: AuthUser | null; isValid: boolean }) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>()((set) => ({
  token: '',
  refreshToken: '',
  user: null,
  isValid: false,
  ready: false,
  setSession: ({ token, refreshToken, user, isValid }) =>
    set((s) => ({ token, refreshToken: refreshToken ?? s.refreshToken, user, isValid, ready: true })),
  clearSession: () => set({ token: '', refreshToken: '', user: null, isValid: false, ready: true }),
}))

const STORAGE_KEY = 'gm_session'
const REFRESH_KEY = 'gm_refresh_token'

export function persistSession(token: string, user: AuthUser, refreshToken?: string) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }))
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken)
  useAuthStore.getState().setSession({ token, refreshToken, user, isValid: true })
}

export function endSession() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(REFRESH_KEY)
  useAuthStore.getState().clearSession()
}

export function loadStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return useAuthStore.getState().clearSession()
    const { token, user } = JSON.parse(raw) as { token: string; user: AuthUser }
    const refreshToken = localStorage.getItem(REFRESH_KEY) ?? undefined
    if (token && user) useAuthStore.getState().setSession({ token, refreshToken, user, isValid: true })
    else useAuthStore.getState().clearSession()
  } catch {
    useAuthStore.getState().clearSession()
  }
}
