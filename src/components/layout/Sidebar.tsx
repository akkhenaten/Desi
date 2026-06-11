import { NavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { buildingConfig } from '@/../building.config'
import { useAuth } from '@/hooks/useAuth'
import { LogOut } from 'lucide-react'

interface NavItem {
  to: string
  label: string
  icon: React.ReactNode
}

interface SidebarProps {
  items: NavItem[]
}

export function Sidebar({ items }: SidebarProps) {
  const { user, signOut } = useAuth()

  return (
    <aside className="w-[220px] min-h-screen bg-sidebar flex flex-col fixed left-0 top-0 bottom-0 z-40">
      <div className="px-5 py-6 border-b border-white/10">
        <img src={buildingConfig.logo} alt={buildingConfig.name} className="h-8 w-auto" onError={e => { e.currentTarget.style.display = 'none' }} />
        <p className="text-white/50 text-xs mt-1 font-sans">{buildingConfig.name}</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {items.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-sans transition-colors',
              isActive
                ? 'bg-orange text-white'
                : 'text-white/60 hover:text-white hover:bg-white/8'
            )}
          >
            <span className="w-4 h-4 shrink-0">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 mb-1">
          <div className="w-7 h-7 rounded-full bg-orange/20 flex items-center justify-center text-orange text-xs font-semibold">
            {user?.full_name?.charAt(0) ?? '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">{user?.full_name}</p>
            <p className="text-white/40 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-white/50 hover:text-white hover:bg-white/8 text-sm transition-colors"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
