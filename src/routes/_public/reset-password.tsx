import { createFileRoute } from '@tanstack/react-router'
import { PendingNotice, PublicScaffold, ScaffoldForm } from '#/components/scaffold'

export const Route = createFileRoute('/_public/reset-password')({
  validateSearch: (s: Record<string, unknown>): { token?: string } =>
    typeof s.token === 'string' && s.token ? { token: s.token } : {},
  component: ResetPassword,
})

function ResetPassword() {
  const { token } = Route.useSearch()
  return (
    <PublicScaffold title="Reset Password" intro="Set a new password from a valid password reset link.">
      {!token && (
        <PendingNotice>
          No reset token was found in this link. Please open the reset link from your password recovery email, or
          request a new one from the forgot password page.
        </PendingNotice>
      )}
      <ScaffoldForm
        fields={[
          { name: 'password', label: 'New password', type: 'password', required: true },
          { name: 'confirmPassword', label: 'Confirm new password', type: 'password', required: true },
        ]}
        submitLabel="Set new password"
      />
    </PublicScaffold>
  )
}
