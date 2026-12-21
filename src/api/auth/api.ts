import { apiClient } from '../client'
import { endSession, persistSession, useAuthStore, type AuthUser, type UserRole } from '#/stores/auth'
import type {
  AuthMe,
  ChangePasswordRequest,
  EmailRequest,
  LoginRequest,
  RefreshRequest,
  RegisterClientIndividualRequest,
  RegisterClientOrganisationRequest,
  RegisterGuardRequest,
  ResetPasswordRequest,
  TokenResponse,
  VerifyEmailRequest,
} from './types'
import type { MutationResponse } from '../types'

const BASE = '/api/v1/auth'

/** Map a backend role string (unprobed casing/enum) to a frontend `UserRole`. */
export function normalizeRole(raw: unknown): UserRole | undefined {
  if (typeof raw !== 'string') return undefined
  const r = raw.toUpperCase()
  if (r.includes('SUPER')) return 'super_admin'
  if (r.includes('ADMIN')) return 'admin'
  if (r.includes('GUARD')) return 'guard'
  if (r.includes('CLIENT')) return 'client'
  return undefined
}

export function dashboardForRole(role: UserRole | string | undefined): string {
  switch (role) {
    case 'client':
      return '/client'
    case 'guard':
      return '/guard'
    case 'admin':
    case 'super_admin':
      return '/admin'
    default:
      return '/'
  }
}

export function pickAccessToken(res: TokenResponse | undefined): string | undefined {
  if (!res) return undefined
  return res.accessToken ?? res.token
}

export function pickRefreshToken(res: TokenResponse | undefined): string | undefined {
  return res?.refreshToken
}

function toAuthUser(me: AuthMe, emailFallback?: string): AuthUser {
  const role = normalizeRole(me.role)
  return {
    id: String(me.id ?? me.email ?? emailFallback ?? 'me'),
    email: me.email ?? emailFallback,
    ...(role ? { role } : {}),
    ...(Array.isArray(me.permissions) ? { permissions: me.permissions } : {}),
    ...me,
    // Re-apply normalized fields after the spread (backend casing is unprobed).
    ...(role ? { role } : {}),
    ...(Array.isArray(me.permissions) ? { permissions: me.permissions } : {}),
  }
}

export async function login(body: LoginRequest) {
  const { data } = await apiClient.post<TokenResponse>(`${BASE}/login`, body)
  return data
}

export async function refresh(body: RefreshRequest) {
  const { data } = await apiClient.post<TokenResponse>(`${BASE}/refresh`, body)
  return data
}

export async function getMe() {
  const { data } = await apiClient.get<AuthMe>(`${BASE}/me`)
  return data
}

/**
 * Persist a probed token response (`{ user, accessToken, refreshToken, expiresIn }`
 * from login/register), then fetch `/me` so role/permissions come from the
 * profile. Returns undefined when the response carries no usable token
 * (e.g. a future register variant that only creates the account).
 */
export async function applyTokenResponse(
  tokenRes: TokenResponse,
  emailFallback?: string,
): Promise<AuthUser | undefined> {
  const accessToken = pickAccessToken(tokenRes)
  if (!accessToken) return undefined
  const refreshToken = pickRefreshToken(tokenRes)
  const provisional = toAuthUser(tokenRes.user ?? {}, emailFallback)
  persistSession(accessToken, provisional, refreshToken)
  try {
    const me = await getMe()
    const user = toAuthUser(me, emailFallback)
    persistSession(accessToken, user, refreshToken)
    return user
  } catch {
    return provisional
  }
}

/**
 * Full login flow: POST credentials, persist the token pair, fetch `/me`,
 * then persist the normalized session. Throws if no usable token is returned.
 */
export async function loginAndLoadSession(body: LoginRequest): Promise<AuthUser> {
  const tokenRes = await login(body)
  const user = await applyTokenResponse(tokenRes, body.email)
  if (!user) {
    throw new Error('Sign-in succeeded but the API returned no access token. Please check the API response shape (docs/api/README.md).')
  }
  return user
}

/** Rotate the stored refresh token and persist the new pair. Returns false on failure. */
export async function refreshSession(): Promise<boolean> {
  const refreshToken = useAuthStore.getState().refreshToken
  if (!refreshToken) return false
  try {
    const res = await refresh({ refreshToken })
    const accessToken = pickAccessToken(res)
    if (!accessToken) return false
    const user = useAuthStore.getState().user
    persistSession(accessToken, user ?? { id: 'me' }, pickRefreshToken(res) ?? refreshToken)
    return true
  } catch {
    endSession()
    return false
  }
}

export async function logout() {
  try {
    await apiClient.post(`${BASE}/logout`)
  } finally {
    endSession()
  }
}

export async function logoutAll() {
  try {
    await apiClient.post(`${BASE}/logout-all`)
  } finally {
    endSession()
  }
}

export async function changePassword(body: ChangePasswordRequest) {
  const { data } = await apiClient.patch<MutationResponse>(`${BASE}/me/password`, body)
  return data
}

export async function resendVerification(body: EmailRequest) {
  const { data } = await apiClient.post<MutationResponse>(`${BASE}/resend-verification`, body)
  return data
}

export async function verifyEmail(body: VerifyEmailRequest) {
  const { data } = await apiClient.post<MutationResponse>(`${BASE}/verify-email`, body)
  return data
}

export async function forgotPassword(body: EmailRequest) {
  const { data } = await apiClient.post<MutationResponse>(`${BASE}/forgot-password`, body)
  return data
}

export async function resetPassword(body: ResetPasswordRequest) {
  const { data } = await apiClient.post<MutationResponse>(`${BASE}/reset-password`, body)
  return data
}

// Registration is probed to return the same token pair as login (201), so
// callers can auto-apply the session via `applyTokenResponse`.
export async function registerGuard(body: RegisterGuardRequest) {
  const { data } = await apiClient.post<TokenResponse>(`${BASE}/register/guard`, body)
  return data
}

export async function registerClientIndividual(body: RegisterClientIndividualRequest) {
  const { data } = await apiClient.post<TokenResponse>(`${BASE}/register/client/individual`, body)
  return data
}

export async function registerClientOrganisation(body: RegisterClientOrganisationRequest) {
  const { data } = await apiClient.post<TokenResponse>(`${BASE}/register/client/organisation`, body)
  return data
}
