import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { Home, KeyRound, Package, ClipboardList, MessageSquare, Calendar } from 'lucide-react'

const nav = [
  { to: '/resident', label: 'Home', icon: <Home size={14} /> },
  { to: '/resident/keys', label: 'Keys', icon: <KeyRound size={14} /> },
  { to: '/resident/parcels', label: 'Parcels', icon: <Package size={14} /> },
  { to: '/resident/maintenance', label: 'Maintenance', icon: <ClipboardList size={14} /> },
  { to: '/resident/messages', label: 'Messages', icon: <MessageSquare size={14} /> },
  { to: '/resident/amenities', label: 'Amenities', icon: <Calendar size={14} /> },
]

export function ResidentLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar items={nav} />
      <main className="flex-1 ml-[220px] p-6">
        <Outlet />
      </main>
    </div>
  )
}
