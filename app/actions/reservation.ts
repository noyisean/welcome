'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export type ReservationState = {
  error?: string
  reservationNumber?: string
}

export async function submitReservation(
  _prev: ReservationState,
  formData: FormData
): Promise<ReservationState> {
  const supabase = await createClient()

  // ── Read fields ──────────────────────────────────────────────────────────
  const eventId      = formData.get('event_id') as string
  const name         = (formData.get('name') as string)?.trim()
  const gender       = formData.get('gender') as string
  const age          = parseInt(formData.get('age') as string, 10)
  const phone        = (formData.get('phone') as string)?.trim()
  const instagram    = (formData.get('instagram') as string)?.trim()
  const motivation   = (formData.get('motivation') as string)?.trim() || null
  const refundBank   = (formData.get('refund_bank') as string)?.trim()
  const refundAccount= (formData.get('refund_account') as string)?.trim()
  const accountHolder= (formData.get('account_holder') as string)?.trim()

  // ── Basic validation ─────────────────────────────────────────────────────
  if (!eventId || !name || !gender || !age || !phone || !instagram || !refundBank || !refundAccount || !accountHolder) {
    return { error: '모든 필수 항목을 입력해 주세요.' }
  }
  if (![20, 21].includes(age)) {
    return { error: '20세 또는 21세만 신청 가능합니다.' }
  }

  // ── Check event is still open ─────────────────────────────────────────────
  const { data: event, error: eventError } = await supabase
    .from('events')
    .select('id, reservation_status, capacity, current_reservations')
    .eq('id', eventId)
    .single()

  if (eventError || !event) {
    return { error: '행사 정보를 불러올 수 없습니다.' }
  }

  const isSoldOut = event.reservation_status === 'SOLD_OUT' || event.current_reservations >= event.capacity
  const finalStatus = isSoldOut ? 'WAITLIST' : 'PENDING'

  // ── Duplicate phone check ─────────────────────────────────────────────────
  const { data: existing } = await supabase
    .from('reservations')
    .select('id')
    .eq('event_id', eventId)
    .eq('phone', phone)
    .maybeSingle()

  if (existing) {
    return { error: '이미 같은 전화번호로 신청 내역이 있습니다.' }
  }

  // ── Insert ────────────────────────────────────────────────────────────────
  const { data: reservation, error: insertError } = await supabase
    .from('reservations')
    .insert({
      event_id:          eventId,
      name,
      gender,
      age,
      phone,
      instagram,
      motivation,
      refund_bank:       refundBank,
      refund_account:    refundAccount,
      account_holder:    accountHolder,
      reservation_status: finalStatus,
    })
    .select('reservation_number')
    .single()

  if (insertError || !reservation) {
    console.error('[v0] reservation insert error:', insertError)
    return { error: '신청 중 오류가 발생했습니다. 다시 시도해 주세요.' }
  }

  redirect(`/reservation/success?number=${reservation.reservation_number}&waitlist=${finalStatus === 'WAITLIST'}`)
}
