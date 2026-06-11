import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { LayoutDashboard, Wrench, FileText, BarChart2, MapPin } from 'lucide-react'

const nav = [
  { to: '/fm', label: 'Dashboard', icon: <LayoutDashboard size={14} /> },
  { to: '/fm/assets', label: 'Assets', icon: <Wrench size={14} /> },
  { to: '/fm/compliance', label: 'Compliance', icon: <FileText size={14} /> },
  { to: '/fm/reports', label: 'Reports', icon: <BarChart2 size={14} /> },
  { to: '/fm/locations', label: 'Locations', icon: <MapPin size={14} /> },
]

export function FMLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar items={nav} />
      <main className="flex-1 ml-[220px] p-6">
        <Outlet />
      </main>
    </div>
  )
}
