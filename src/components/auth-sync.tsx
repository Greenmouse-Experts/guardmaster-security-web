import { useEffect } from 'react'
import { loadStoredSession } from '#/stores/auth'

export function AuthSync() {
  useEffect(() => {
    loadStoredSession()
    const onStorage = () => loadStoredSession()
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])
  return null
}
