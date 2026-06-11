import { supabase } from './supabase'

export type NotificationChannel = 'in_app' | 'push' | 'email' | 'sms'

export type NotificationEvent =
  | 'parcel_arrived'
  | 'key_released'
  | 'key_overdue'
  | 'maintenance_update'
  | 'announcement'
  | 'approval_required'
  | 'approval_decision'
  | 'visitor_arrived'
  | 'amenity_booking_confirmed'
  | 'amenity_booking_cancelled'
  | 'defect_raised'
  | 'defect_resolved'
  | 'lease_expiry_reminder'
  | 'contractor_arriving'

interface SendNotificationOptions {
  recipientId: string
  event: NotificationEvent
  title: string
  body: string
  data?: Record<string, unknown>
  channels?: NotificationChannel[]
}

export async function sendNotification(opts: SendNotificationOptions) {
  const { error } = await supabase.functions.invoke('notify', { body: opts })
  if (error) console.error('Notification failed:', error)
}

export async function markNotificationRead(notificationId: string) {
  await supabase
    .from('notifications' as never)
    .update({ read_at: new Date().toISOString() } as never)
    .eq('id', notificationId)
}
