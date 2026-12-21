import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '#/stores/auth'
import { isSafeRedirect } from '#/lib/redirect'

export function RequireAuth({ children, roles }: { children: ReactNode; roles?: string[] }) {
  const { ready, isValid, user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const redirected = useRef(false)

  const isAdminRoute = location.pathname.startsWith('/admin')
  const allowed = isValid && (!roles || (user?.role && roles.includes(user.role)))

  useEffect(() => {
    if (!ready || redirected.current) return
    if (!isValid) {
      redirected.current = true
      const target = isSafeRedirect(location.href) ? location.href : undefined
      navigate({
        to: isAdminRoute ? '/admin/login' : '/login',
        search: target ? { redirect: target } : {},
        replace: true,
      } as never)
    } else if (!allowed) {
      redirected.current = true
      navigate({ to: '/', replace: true })
    }
  }, [ready, isValid, allowed, isAdminRoute, location.href, navigate])

  if (!ready || !allowed) {
    return <div className="p-8 animate-pulse text-sm text-muted-foreground">Loading…</div>
  }
  return <>{children}</>
}
