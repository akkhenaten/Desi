import { useAuth } from '@/hooks/useAuth'
import { buildingConfig } from '@/../building.config'

export function ResidentHome() {
  const { user } = useAuth()
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">
        Good morning{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}
      </h1>
      <p className="text-muted text-sm mb-6">{buildingConfig.name}</p>
      <div className="grid grid-cols-2 gap-4 max-w-xl">
        {[
          { label: 'Parcels waiting', value: '—' },
          { label: 'Keys out', value: '—' },
          { label: 'Open maintenance', value: '—' },
          { label: 'Unread messages', value: '—' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-lg p-4 shadow-card">
            <p className="text-muted text-xs mb-1">{stat.label}</p>
            <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
