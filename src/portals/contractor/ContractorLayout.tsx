import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { LayoutDashboard, KeyRound, ClipboardList, User } from 'lucide-react'

const nav = [
  { to: '/contractor', label: 'Dashboard', icon: <LayoutDashboard size={14} /> },
  { to: '/contractor/keys', label: 'Key Access', icon: <KeyRound size={14} /> },
  { to: '/contractor/jobs', label: 'Jobs', icon: <ClipboardList size={14} /> },
  { to: '/contractor/profile', label: 'Profile', icon: <User size={14} /> },
]

export function ContractorLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar items={nav} />
      <main className="flex-1 ml-[220px] p-6">
        <Outlet />
      </main>
    </div>
  )
}
