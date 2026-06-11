import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import type { UserRole } from '@/types'

interface Props {
  children: React.ReactNode
  allowedRoles?: UserRole[]
}

export function ProtectedRoute({ children, allowedRoles }: Props) {
  const { session, role, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="min-h-screen bg-surface flex items-center justify-center"><div className="w-6 h-6 border-2 border-orange border-t-transparent rounded-full animate-spin" /></div>
  if (!session) return <Navigate to="/login" state={{ from: location }} replace />
  if (allowedRoles && role && !allowedRoles.includes(role)) return <Navigate to="/unauthorised" replace />

  return <>{children}</>
}
