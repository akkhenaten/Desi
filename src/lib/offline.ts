import { supabase } from './supabase'

export interface OfflineSyncEntry {
  id: string
  table_name: string
  operation: 'INSERT' | 'UPDATE'
  payload: Record<string, unknown>
  created_at: string  // timestamp preserved from when action was taken offline
  synced_at: string | null
  error: string | null
}

/** Queue an action performed offline for later sync. Timestamp is the moment the user acted. */
export async function queueOfflineAction(
  tableName: string,
  operation: 'INSERT' | 'UPDATE',
  payload: Record<string, unknown>
) {
  const entry: Omit<OfflineSyncEntry, 'id' | 'synced_at' | 'error'> = {
    table_name: tableName,
    operation,
    payload,
    created_at: new Date().toISOString(),
  }

  const queue = getLocalQueue()
  queue.push({ ...entry, id: crypto.randomUUID(), synced_at: null, error: null })
  localStorage.setItem('offline_sync_queue', JSON.stringify(queue))
}

export function getLocalQueue(): OfflineSyncEntry[] {
  try {
    return JSON.parse(localStorage.getItem('offline_sync_queue') ?? '[]')
  } catch {
    return []
  }
}

/** Flush the offline queue when connectivity is restored. */
export async function flushOfflineQueue() {
  const queue = getLocalQueue()
  if (!queue.length) return

  const pending = queue.filter(e => !e.synced_at && !e.error)
  for (const entry of pending) {
    try {
      if (entry.operation === 'INSERT') {
        await supabase.from(entry.table_name as never).insert(entry.payload as never)
      } else {
        const { id, ...rest } = entry.payload as { id: string }
        await supabase.from(entry.table_name as never).update(rest as never).eq('id', id)
      }
      entry.synced_at = new Date().toISOString()
    } catch (err) {
      entry.error = String(err)
    }
  }

  localStorage.setItem('offline_sync_queue', JSON.stringify(queue))
}

export function getPendingCount(): number {
  return getLocalQueue().filter(e => !e.synced_at && !e.error).length
}
