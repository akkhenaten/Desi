import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import {
  LayoutDashboard, KeyRound, Package, ClipboardList, Shield,
  Car, Sparkles, Users, MessageSquare, Building2, BarChart2,
} from 'lucide-react'

const nav = [
  { to: '/ops', label: 'Dashboard', icon: <LayoutDashboard size={14} /> },
  { to: '/ops/keys', label: 'Keys', icon: <KeyRound size={14} /> },
  { to: '/ops/parcels', label: 'Parcels', icon: <Package size={14} /> },
  { to: '/ops/dor', label: 'Daily Operations', icon: <ClipboardList size={14} /> },
  { to: '/ops/security', label: 'Security', icon: <Shield size={14} /> },
  { to: '/ops/car-park', label: 'Car Park', icon: <Car size={14} /> },
  { to: '/ops/cleaning', label: 'Cleaning', icon: <Sparkles size={14} /> },
  { to: '/ops/residents', label: 'Residents', icon: <Users size={14} /> },
  { to: '/ops/comms', label: 'Communications', icon: <MessageSquare size={14} /> },
  { to: '/ops/contractors', label: 'Contractors', icon: <Building2 size={14} /> },
  { to: '/ops/reports', label: 'Reports', icon: <BarChart2 size={14} /> },
]

export function OperationsLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar items={nav} />
      <main className="flex-1 ml-[220px] p-6">
        <Outlet />
      </main>
    </div>
  )
}
