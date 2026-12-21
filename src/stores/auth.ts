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
  user: AuthUser | null
  isValid: boolean
  ready: boolean
  setSession: (s: { token: string; user: AuthUser | null; isValid: boolean }) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>()((set) => ({
  token: '',
  user: null,
  isValid: false,
  ready: false,
  setSession: ({ token, user, isValid }) => set({ token, user, isValid, ready: true }),
  clearSession: () => set({ token: '', user: null, isValid: false, ready: true }),
}))

const STORAGE_KEY = 'gm_session'

export function persistSession(token: string, user: AuthUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }))
  useAuthStore.getState().setSession({ token, user, isValid: true })
}

export function endSession() {
  localStorage.removeItem(STORAGE_KEY)
  useAuthStore.getState().clearSession()
}

export function loadStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return useAuthStore.getState().clearSession()
    const { token, user } = JSON.parse(raw) as { token: string; user: AuthUser }
    if (token && user) useAuthStore.getState().setSession({ token, user, isValid: true })
    else useAuthStore.getState().clearSession()
  } catch {
    useAuthStore.getState().clearSession()
  }
}
