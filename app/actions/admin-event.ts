'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

type EventPayload = {
  title: string
  description?: string
  date: string
  start_time: string
  end_time?: string
  venue_name?: string
  venue_address?: string
  capacity: number
  reservation_status: string
  event_status: string
  ticket_price?: number
  ticket_bank?: string
  ticket_account?: string
  ticket_holder?: string
  reservation_open?: string
  reservation_close?: string
}

export async function createEvent(payload: EventPayload) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { data, error } = await supabase.from('events').insert(payload).select('id').single()
  if (error) return { error: error.message }

  await supabase.from('activity_log').insert({
    admin_id: user.id, admin_email: user.email,
    action: 'CREATE_EVENT', target_type: 'event', target_id: data.id,
    meta: { title: payload.title },
  })

  revalidatePath('/admin/events')
  revalidatePath('/admin')
  return { success: true, id: data.id }
}

export async function updateEvent(id: string, payload: Partial<EventPayload>) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('events').update(payload).eq('id', id)
  if (error) return { error: error.message }

  await supabase.from('activity_log').insert({
    admin_id: user.id, admin_email: user.email,
    action: 'UPDATE_EVENT', target_type: 'event', target_id: id,
    meta: payload,
  })

  revalidatePath('/admin/events')
  revalidatePath('/admin')
  return { success: true }
}

export async function duplicateEvent(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { data: source } = await supabase.from('events').select('*').eq('id', id).single()
  if (!source) return { error: 'Event not found' }

  const { id: _id, created_at: _c, current_reservations: _cr, ...rest } = source
  const { data, error } = await supabase
    .from('events')
    .insert({ ...rest, title: `${rest.title} (복사본)`, event_status: 'DRAFT', reservation_status: 'CLOSED', current_reservations: 0 })
    .select('id').single()

  if (error) return { error: error.message }

  await supabase.from('activity_log').insert({
    admin_id: user.id, admin_email: user.email,
    action: 'DUPLICATE_EVENT', target_type: 'event', target_id: data.id,
  })

  revalidatePath('/admin/events')
  return { success: true, id: data.id }
}
