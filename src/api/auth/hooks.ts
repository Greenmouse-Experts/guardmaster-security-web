import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '#/stores/auth'
import {
  changePassword,
  dashboardForRole,
  forgotPassword,
  getMe,
  loginAndLoadSession,
  logout,
  logoutAll,
  refreshSession,
  registerClientIndividual,
  registerClientOrganisation,
  registerGuard,
  resendVerification,
  resetPassword,
  verifyEmail,
} from './api'
import { authKeys } from './keys'
import type {
  ChangePasswordRequest,
  EmailRequest,
  LoginRequest,
  RegisterClientIndividualRequest,
  RegisterClientOrganisationRequest,
  RegisterGuardRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
} from './types'

export { dashboardForRole }

/** Logs in, loads `/me`, persists the session, and returns the landing dashboard for the role. */
export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: LoginRequest) => loginAndLoadSession(body),
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me(), user)
    },
  })
}

export function useMe() {
  const token = useAuthStore((s) => s.token)
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: getMe,
    enabled: Boolean(token),
  })
}

export function useRefreshSession() {
  return useMutation({ mutationFn: refreshSession })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logout,
    onSettled: () => queryClient.clear(),
  })
}

export function useLogoutAll() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logoutAll,
    onSettled: () => queryClient.clear(),
  })
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (body: ChangePasswordRequest) => changePassword(body),
  })
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (body: EmailRequest) => forgotPassword(body),
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (body: ResetPasswordRequest) => resetPassword(body),
  })
}

export function useResendVerification() {
  return useMutation({
    mutationFn: (body: EmailRequest) => resendVerification(body),
  })
}

export function useVerifyEmail() {
  return useMutation({
    mutationFn: (body: VerifyEmailRequest) => verifyEmail(body),
  })
}

export function useRegisterGuard() {
  return useMutation({
    mutationFn: (body: RegisterGuardRequest) => registerGuard(body),
  })
}

export function useRegisterClientIndividual() {
  return useMutation({
    mutationFn: (body: RegisterClientIndividualRequest) => registerClientIndividual(body),
  })
}

export function useRegisterClientOrganisation() {
  return useMutation({
    mutationFn: (body: RegisterClientOrganisationRequest) => registerClientOrganisation(body),
  })
}
