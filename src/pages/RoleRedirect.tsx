import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export function RoleRedirect() {
  const { portal, loading } = useAuth()

  if (loading) return null

  switch (portal) {
    case 'resident': return <Navigate to="/resident" replace />
    case 'operations': return <Navigate to="/ops" replace />
    case 'fm': return <Navigate to="/fm" replace />
    case 'contractor': return <Navigate to="/contractor" replace />
    default: return <Navigate to="/login" replace />
  }
}
