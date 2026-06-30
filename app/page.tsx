import { createClient } from '@/lib/supabase/server'
import { Hero } from '@/components/hero'
import { Philosophy } from '@/components/philosophy'
import { Experience } from '@/components/experience'
import { DressCode } from '@/components/dress-code'
import { WhyYB } from '@/components/why-yb'
import { Reservation } from '@/components/reservation'
import { FAQ } from '@/components/faq'
import { InstagramCTA } from '@/components/instagram-cta'
import { Footer } from '@/components/footer'

export default async function Home() {
  const supabase = await createClient()

  // Fetch the first OPEN + UPCOMING event
  const { data: event } = await supabase
    .from('events')
    .select('id, title, reservation_status, capacity, current_reservations, ticket_bank, ticket_account, ticket_holder')
    .eq('event_status', 'UPCOMING')
    .in('reservation_status', ['OPEN', 'SOLD_OUT'])
    .order('date', { ascending: true })
    .limit(1)
    .maybeSingle()

  return (
    <main>
      <Hero />
      <Philosophy />
      <Experience />
      <DressCode />
      <WhyYB />
      {event ? (
        <Reservation
          eventId={event.id}
          ticketBank={event.ticket_bank ?? '토스뱅크'}
          ticketAccount={event.ticket_account ?? '100202499196'}
          ticketHolder={event.ticket_holder ?? '김형보'}
        />
      ) : (
        <ReservationClosed />
      )}
      <FAQ />
      <InstagramCTA />
      <Footer />
    </main>
  )
}

function ReservationClosed() {
  return (
    <section id="reservation" className="relative bg-black py-32 md:py-52 px-6">
      <div className="chrome-divider" />
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8">
        <div className="chrome-line-v h-16" />
        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">Reservation</p>
        <h2 className="font-heading text-4xl md:text-6xl font-light text-white text-balance">
          현재 신청이 마감되었습니다.
        </h2>
        <p className="font-sans text-sm text-white/30 leading-relaxed max-w-xs">
          다음 행사 공지를 Instagram에서 확인하세요.
        </p>
      </div>
    </section>
  )
}
