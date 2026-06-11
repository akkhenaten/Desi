import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/components/layout/AuthProvider'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { Login } from '@/pages/Login'
import { RoleRedirect } from '@/pages/RoleRedirect'

import { ResidentLayout } from '@/portals/resident/ResidentLayout'
import { ResidentHome } from '@/portals/resident/ResidentHome'

import { OperationsLayout } from '@/portals/operations/OperationsLayout'
import { OperationsHome } from '@/portals/operations/OperationsHome'

import { FMLayout } from '@/portals/fm/FMLayout'
import { FMHome } from '@/portals/fm/FMHome'

import { ContractorLayout } from '@/portals/contractor/ContractorLayout'
import { ContractorHome } from '@/portals/contractor/ContractorHome'

function Unauthorised() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <p className="text-muted">You are not authorised to access this page.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorised" element={<Unauthorised />} />

          <Route path="/" element={<ProtectedRoute><RoleRedirect /></ProtectedRoute>} />

          <Route
            path="/resident"
            element={<ProtectedRoute allowedRoles={['resident']}><ResidentLayout /></ProtectedRoute>}
          >
            <Route index element={<ResidentHome />} />
          </Route>

          <Route
            path="/ops"
            element={<ProtectedRoute allowedRoles={['concierge', 'operations_manager', 'security', 'cleaning', 'building_manager', 'admin']}><OperationsLayout /></ProtectedRoute>}
          >
            <Route index element={<OperationsHome />} />
          </Route>

          <Route
            path="/fm"
            element={<ProtectedRoute allowedRoles={['fm_engineer', 'asset_manager', 'building_manager', 'admin']}><FMLayout /></ProtectedRoute>}
          >
            <Route index element={<FMHome />} />
          </Route>

          <Route
            path="/contractor"
            element={<ProtectedRoute allowedRoles={['contractor']}><ContractorLayout /></ProtectedRoute>}
          >
            <Route index element={<ContractorHome />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
