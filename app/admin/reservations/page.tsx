import { createClient } from '@/lib/supabase/server'
import { ReservationsClient } from '@/components/admin/reservations-client'

interface Props {
  searchParams: Promise<{ status?: string; q?: string; id?: string; event?: string }>
}

export default async function AdminReservations({ searchParams }: Props) {
  const { status, q, id, event: eventFilter } = await searchParams
  const supabase = await createClient()

  // Fetch all events for filter dropdown
  const { data: events } = await supabase
    .from('events')
    .select('id, title, date')
    .order('date', { ascending: false })

  // Build query
  let query = supabase
    .from('reservations')
    .select(`
      id, reservation_number, name, gender, age, phone, instagram,
      motivation, refund_bank, refund_account, account_holder,
      payment_status, reservation_status, admin_note,
      checked_in_at, approved_at, paid_at, created_at,
      event_id,
      events(id, title, date)
    `)
    .order('created_at', { ascending: false })

  if (status) query = query.eq('reservation_status', status)
  if (eventFilter) query = query.eq('event_id', eventFilter)
  if (q) query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%,instagram.ilike.%${q}%,reservation_number.ilike.%${q}%`)

  const { data: reservations } = await query

  // Find selected reservation for detail panel
  const selected = id ? reservations?.find(r => r.id === id) ?? null : null

  return (
    <ReservationsClient
      reservations={reservations ?? []}
      events={events ?? []}
      selected={selected}
      filters={{ status, q, id, event: eventFilter }}
    />
  )
}
