'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateReservationStatus(id: string, status: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const extra: Record<string, string> = {}
  if (status === 'APPROVED')  extra.approved_at   = new Date().toISOString()
  if (status === 'ATTENDED')  extra.checked_in_at = new Date().toISOString()
  if (status === 'PAID')      extra.paid_at        = new Date().toISOString()

  const { error } = await supabase
    .from('reservations')
    .update({ reservation_status: status, ...extra })
    .eq('id', id)

  if (error) return { error: error.message }

  // Log activity
  await supabase.from('activity_log').insert({
    admin_id:    user.id,
    admin_email: user.email,
    action:      `STATUS_CHANGE → ${status}`,
    target_type: 'reservation',
    target_id:   id,
    meta:        { status },
  })

  revalidatePath('/admin/reservations')
  revalidatePath('/admin')
  return { success: true }
}

export async function updatePaymentStatus(id: string, status: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const extra: Record<string, string> = {}
  if (status === 'PAID') extra.paid_at = new Date().toISOString()

  const { error } = await supabase
    .from('reservations')
    .update({ payment_status: status, ...extra })
    .eq('id', id)

  if (error) return { error: error.message }

  await supabase.from('activity_log').insert({
    admin_id:    user.id,
    admin_email: user.email,
    action:      `PAYMENT → ${status}`,
    target_type: 'reservation',
    target_id:   id,
    meta:        { status },
  })

  revalidatePath('/admin/reservations')
  return { success: true }
}

export async function updateAdminNote(id: string, note: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase
    .from('reservations')
    .update({ admin_note: note })
    .eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/admin/reservations')
  return { success: true }
}
