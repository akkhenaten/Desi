export type UserRole =
  | 'resident'
  | 'concierge'
  | 'operations_manager'
  | 'security'
  | 'cleaning'
  | 'fm_engineer'
  | 'asset_manager'
  | 'contractor'
  | 'building_manager'
  | 'admin'

export type Portal = 'resident' | 'operations' | 'fm' | 'contractor'

export interface User {
  id: string
  email: string
  full_name: string
  role: UserRole
  building_id: string
  unit_id?: string
  avatar_url?: string
  created_at: string
}

export interface Unit {
  id: string
  building_id: string
  unit_number: string
  floor: number
  bedrooms: number
  status: 'occupied' | 'vacant' | 'reserved'
}

export interface Arrangement {
  id: string
  building_id: string
  unit_id: string
  resident_id: string
  type: 'owner' | 'tenant'
  start_date: string
  end_date: string | null
  status: 'active' | 'expired' | 'terminated'
  created_at: string
}

export type RAGStatus = 'red' | 'amber' | 'green'

export interface ApprovalRequest {
  id: string
  building_id: string
  module: string
  subject_type: string
  subject_id: string
  requested_by: string
  approver_id: string | null
  status: 'pending' | 'approved' | 'rejected' | 'withdrawn'
  notes: string | null
  created_at: string
  decided_at: string | null
}

export interface AuditEntry {
  id: string
  building_id: string
  actor_id: string
  actor_name: string
  action: string
  subject_type: string
  subject_id: string
  before_state: Record<string, unknown> | null
  after_state: Record<string, unknown> | null
  ip_address: string | null
  created_at: string
}
