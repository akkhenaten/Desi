import { buildingConfig } from '@/../building.config'

export function OperationsHome() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">Operations</h1>
      <p className="text-muted text-sm mb-6">{buildingConfig.name}</p>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Parcels pending', value: '—' },
          { label: 'Keys out', value: '—' },
          { label: 'Keys overdue', value: '—' },
          { label: 'DOR tasks today', value: '—' },
          { label: 'Open defects', value: '—' },
          { label: 'Contractors on site', value: '—' },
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
