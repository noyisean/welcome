import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function AdminOverview() {
  const supabase = await createClient()

  // Fetch upcoming events with reservation counts
  const { data: events } = await supabase
    .from('events')
    .select('id, title, date, capacity, current_reservations, reservation_status, event_status')
    .order('date', { ascending: true })
    .limit(5)

  // Fetch recent reservations
  const { data: recent } = await supabase
    .from('reservations')
    .select('id, reservation_number, name, reservation_status, created_at, events(title)')
    .order('created_at', { ascending: false })
    .limit(8)

  // Aggregate stats for first upcoming event
  const activeEvent = events?.find(e => e.event_status === 'UPCOMING')

  const { data: stats } = activeEvent ? await supabase
    .from('reservations')
    .select('reservation_status')
    .eq('event_id', activeEvent.id) : { data: null }

  const counts = {
    pending:  stats?.filter(r => r.reservation_status === 'PENDING').length  ?? 0,
    approved: stats?.filter(r => r.reservation_status === 'APPROVED').length ?? 0,
    paid:     stats?.filter(r => r.reservation_status === 'PAID').length     ?? 0,
    waitlist: stats?.filter(r => r.reservation_status === 'WAITLIST').length ?? 0,
  }

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-10">
        <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-2">Dashboard</p>
        <h1 className="font-heading text-3xl font-light text-white">Overview</h1>
      </div>

      {/* Active event banner */}
      {activeEvent && (
        <div className="mb-10 border border-white/[0.06] bg-[#0d0d0d] p-6 flex items-start justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase">Active Event</p>
            <p className="font-sans text-base text-white font-medium">{activeEvent.title}</p>
            <p className="font-sans text-xs text-white/30">
              {new Date(activeEvent.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${activeEvent.reservation_status === 'OPEN' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span className="font-sans text-[10px] tracking-wider text-white/40 uppercase">
              {activeEvent.reservation_status}
            </span>
          </div>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {[
          { label: 'Pending',  value: counts.pending,  href: '/admin/reservations?status=PENDING'  },
          { label: 'Approved', value: counts.approved, href: '/admin/reservations?status=APPROVED' },
          { label: 'Paid',     value: counts.paid,     href: '/admin/reservations?status=PAID'     },
          { label: 'Waitlist', value: counts.waitlist, href: '/admin/reservations?status=WAITLIST' },
        ].map(({ label, value, href }) => (
          <Link key={label} href={href}
            className="border border-white/[0.06] bg-[#0d0d0d] p-5 flex flex-col gap-2 hover:border-white/15 transition-colors duration-200 group"
          >
            <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase">{label}</p>
            <p className="font-heading text-4xl font-light text-white group-hover:text-white/80">{value}</p>
          </Link>
        ))}
      </div>

      {/* Capacity bar */}
      {activeEvent && (
        <div className="mb-10 border border-white/[0.06] bg-[#0d0d0d] p-6">
          <div className="flex justify-between mb-3">
            <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase">Capacity</p>
            <p className="font-sans text-xs text-white/40">
              {activeEvent.current_reservations} / {activeEvent.capacity}
            </p>
          </div>
          <div className="h-px bg-white/[0.06] relative">
            <div
              className="absolute inset-y-0 left-0 bg-white/40 transition-all duration-700"
              style={{ width: `${Math.min(100, (activeEvent.current_reservations / activeEvent.capacity) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Recent reservations */}
      <div className="border border-white/[0.06] bg-[#0d0d0d]">
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <p className="font-sans text-[9px] tracking-ultra text-white/25 uppercase">Recent Reservations</p>
          <Link href="/admin/reservations" className="font-sans text-[9px] tracking-ultra text-white/20 hover:text-white/50 uppercase transition-colors">
            View all
          </Link>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {recent?.map((r) => (
            <Link key={r.id} href={`/admin/reservations?id=${r.id}`}
              className="flex items-center justify-between px-6 py-3.5 hover:bg-white/[0.02] transition-colors duration-150 group"
            >
              <div className="flex items-center gap-4">
                <span className="font-sans text-[10px] text-white/20 tracking-wider w-28 shrink-0">
                  {r.reservation_number}
                </span>
                <span className="font-sans text-sm text-white/60">{r.name}</span>
              </div>
              <StatusBadge status={r.reservation_status} />
            </Link>
          ))}
          {!recent?.length && (
            <p className="px-6 py-8 font-sans text-sm text-white/20 text-center">
              아직 신청 내역이 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    PENDING:  'text-amber-400/80',
    APPROVED: 'text-emerald-400/80',
    PAID:     'text-emerald-400',
    WAITLIST: 'text-blue-400/80',
    REJECTED: 'text-red-400/70',
    CANCELLED:'text-white/20',
    ATTENDED: 'text-white/60',
    NO_SHOW:  'text-red-400/50',
  }
  return (
    <span className={`font-sans text-[9px] tracking-ultra uppercase ${map[status] ?? 'text-white/30'}`}>
      {status}
    </span>
  )
}
