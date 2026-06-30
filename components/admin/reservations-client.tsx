'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useTransition, useState } from 'react'
import {
  updateReservationStatus,
  updatePaymentStatus,
  updateAdminNote,
} from '@/app/actions/admin-reservation'

type Reservation = {
  id: string
  reservation_number: string
  name: string
  gender: string
  age: number
  phone: string
  instagram: string
  motivation: string | null
  refund_bank: string
  refund_account: string
  account_holder: string
  payment_status: string
  reservation_status: string
  admin_note: string | null
  checked_in_at: string | null
  approved_at: string | null
  paid_at: string | null
  created_at: string
  event_id: string
  events: { id: string; title: string; date: string } | null
}

type Event = { id: string; title: string; date: string }

const STATUS_COLORS: Record<string, string> = {
  PENDING:  'text-amber-400/80',
  APPROVED: 'text-emerald-400/80',
  PAID:     'text-emerald-400',
  WAITLIST: 'text-blue-400/70',
  REJECTED: 'text-red-400/70',
  CANCELLED:'text-white/20',
  ATTENDED: 'text-white/55',
  NO_SHOW:  'text-red-400/50',
}

const RESERVATION_STATUSES = ['PENDING','APPROVED','PAID','WAITLIST','REJECTED','ATTENDED','NO_SHOW','CANCELLED']
const PAYMENT_STATUSES     = ['PENDING','PAID','REFUNDED']

export function ReservationsClient({
  reservations, events, selected: initialSelected, filters,
}: {
  reservations: Reservation[]
  events: Event[]
  selected: Reservation | null
  filters: { status?: string; q?: string; id?: string; event?: string }
}) {
  const router   = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()
  const [note, setNote] = useState(initialSelected?.admin_note ?? '')
  const [selected, setSelected] = useState<Reservation | null>(initialSelected)

  function buildUrl(params: Record<string, string | undefined>) {
    const sp = new URLSearchParams()
    const merged = { ...filters, ...params }
    Object.entries(merged).forEach(([k, v]) => { if (v) sp.set(k, v) })
    return `${pathname}?${sp.toString()}`
  }

  function selectRow(r: Reservation) {
    setSelected(r)
    setNote(r.admin_note ?? '')
    router.push(buildUrl({ id: r.id }), { scroll: false })
  }

  function clearSelection() {
    setSelected(null)
    router.push(buildUrl({ id: undefined }), { scroll: false })
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = (e.currentTarget.elements.namedItem('q') as HTMLInputElement).value
    router.push(buildUrl({ q: q || undefined, id: undefined }))
  }

  function setFilter(key: string, value: string | undefined) {
    router.push(buildUrl({ [key]: value, id: undefined }))
  }

  async function handleStatusChange(id: string, status: string) {
    startTransition(async () => {
      await updateReservationStatus(id, status)
      if (selected?.id === id) setSelected(s => s ? { ...s, reservation_status: status } : s)
    })
  }

  async function handlePaymentChange(id: string, status: string) {
    startTransition(async () => {
      await updatePaymentStatus(id, status)
      if (selected?.id === id) setSelected(s => s ? { ...s, payment_status: status } : s)
    })
  }

  async function handleNoteSave() {
    if (!selected) return
    startTransition(async () => {
      await updateAdminNote(selected.id, note)
    })
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Left panel ── */}
      <div className={`flex flex-col ${selected ? 'w-[55%]' : 'w-full'} border-r border-white/[0.06] transition-all duration-300`}>
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.06] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-1">Admin</p>
            <h1 className="font-heading text-2xl font-light text-white">Reservations</h1>
          </div>
          <span className="font-sans text-xs text-white/25">{reservations.length}건</span>
        </div>

        {/* Filters */}
        <div className="px-6 py-4 border-b border-white/[0.06] flex flex-wrap items-center gap-3 shrink-0">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex items-center border border-white/[0.08] bg-transparent">
            <input
              name="q" defaultValue={filters.q ?? ''}
              placeholder="이름, 전화번호, 인스타..."
              className="bg-transparent px-3 py-2 font-sans text-xs text-white placeholder:text-white/20 outline-none w-48"
            />
            <button type="submit" className="px-3 py-2 font-sans text-[9px] tracking-wider text-white/30 hover:text-white/60 border-l border-white/[0.08] transition-colors">
              검색
            </button>
          </form>

          {/* Status filter */}
          <select
            value={filters.status ?? ''}
            onChange={e => setFilter('status', e.target.value || undefined)}
            className="bg-[#0d0d0d] border border-white/[0.08] px-3 py-2 font-sans text-xs text-white/50 outline-none cursor-pointer"
          >
            <option value="">모든 상태</option>
            {RESERVATION_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* Event filter */}
          <select
            value={filters.event ?? ''}
            onChange={e => setFilter('event', e.target.value || undefined)}
            className="bg-[#0d0d0d] border border-white/[0.08] px-3 py-2 font-sans text-xs text-white/50 outline-none cursor-pointer"
          >
            <option value="">모든 행사</option>
            {events.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>

          {(filters.q || filters.status || filters.event) && (
            <button
              onClick={() => router.push(pathname)}
              className="font-sans text-[9px] tracking-ultra uppercase text-white/20 hover:text-white/50 transition-colors"
            >
              초기화
            </button>
          )}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-[#0a0a0a] border-b border-white/[0.06]">
              <tr>
                {['번호', '이름', '성별', '나이', '상태', '결제', '신청일'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-sans text-[9px] tracking-ultra text-white/20 uppercase font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {reservations.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => selectRow(r)}
                  className={`cursor-pointer transition-colors duration-150 ${
                    selected?.id === r.id
                      ? 'bg-white/[0.05]'
                      : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <td className="px-4 py-3 font-sans text-[10px] text-white/25 tracking-wider">{r.reservation_number}</td>
                  <td className="px-4 py-3 font-sans text-sm text-white/70">{r.name}</td>
                  <td className="px-4 py-3 font-sans text-xs text-white/35">{r.gender}</td>
                  <td className="px-4 py-3 font-sans text-xs text-white/35">{r.age}세</td>
                  <td className="px-4 py-3">
                    <span className={`font-sans text-[9px] tracking-ultra uppercase ${STATUS_COLORS[r.reservation_status] ?? 'text-white/30'}`}>
                      {r.reservation_status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-sans text-[9px] tracking-ultra uppercase ${r.payment_status === 'PAID' ? 'text-emerald-400' : 'text-white/20'}`}>
                      {r.payment_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-sans text-xs text-white/25">
                    {new Date(r.created_at).toLocaleDateString('ko-KR')}
                  </td>
                </tr>
              ))}
              {!reservations.length && (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center font-sans text-sm text-white/20">
                    신청 내역이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Detail panel ── */}
      {selected && (
        <div className="w-[45%] flex flex-col overflow-auto bg-[#080808]">
          {/* Panel header */}
          <div className="px-6 py-5 border-b border-white/[0.06] flex items-start justify-between shrink-0">
            <div>
              <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-1">{selected.reservation_number}</p>
              <h2 className="font-heading text-2xl font-light text-white">{selected.name}</h2>
            </div>
            <button onClick={clearSelection} className="text-white/20 hover:text-white/60 transition-colors text-xl leading-none mt-1">×</button>
          </div>

          <div className="flex-1 overflow-auto px-6 py-6 flex flex-col gap-8">
            {/* Personal info */}
            <Section title="신청자 정보">
              <Field label="성별"   value={selected.gender} />
              <Field label="나이"   value={`${selected.age}세`} />
              <Field label="전화"   value={selected.phone} />
              <Field label="인스타" value={selected.instagram} />
              {selected.motivation && <Field label="지원동기" value={selected.motivation} multiline />}
            </Section>

            {/* Refund info */}
            <Section title="환불 정보">
              <Field label="은행"     value={selected.refund_bank} />
              <Field label="계좌번호" value={selected.refund_account} />
              <Field label="예금주"   value={selected.account_holder} />
            </Section>

            {/* Status actions */}
            <Section title="상태 변경">
              <div className="flex flex-col gap-3">
                <div>
                  <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-2">예약 상태</p>
                  <div className="flex flex-wrap gap-1.5">
                    {RESERVATION_STATUSES.map(s => (
                      <button
                        key={s} disabled={isPending}
                        onClick={() => handleStatusChange(selected.id, s)}
                        className={`px-3 py-1.5 font-sans text-[9px] tracking-wider uppercase border transition-colors duration-150 ${
                          selected.reservation_status === s
                            ? 'border-white/40 text-white bg-white/[0.08]'
                            : 'border-white/[0.06] text-white/30 hover:border-white/20 hover:text-white/60'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-2">결제 상태</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PAYMENT_STATUSES.map(s => (
                      <button
                        key={s} disabled={isPending}
                        onClick={() => handlePaymentChange(selected.id, s)}
                        className={`px-3 py-1.5 font-sans text-[9px] tracking-wider uppercase border transition-colors duration-150 ${
                          selected.payment_status === s
                            ? 'border-white/40 text-white bg-white/[0.08]'
                            : 'border-white/[0.06] text-white/30 hover:border-white/20 hover:text-white/60'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Timestamps */}
            <Section title="타임스탬프">
              <Field label="신청일"   value={fmt(selected.created_at)} />
              {selected.approved_at   && <Field label="승인일"  value={fmt(selected.approved_at)} />}
              {selected.paid_at       && <Field label="입금일"  value={fmt(selected.paid_at)} />}
              {selected.checked_in_at && <Field label="체크인"  value={fmt(selected.checked_in_at)} />}
            </Section>

            {/* Admin note */}
            <Section title="메모">
              <textarea
                value={note} onChange={e => setNote(e.target.value)} rows={4}
                placeholder="관리자 메모를 입력하세요..."
                className="w-full bg-transparent border border-white/[0.08] px-4 py-3 font-sans text-xs text-white placeholder:text-white/15 outline-none resize-none focus:border-white/20 transition-colors"
              />
              <button
                onClick={handleNoteSave} disabled={isPending}
                className="mt-2 px-5 py-2.5 font-sans text-[9px] tracking-ultra uppercase border border-white/15 text-white/40 hover:text-white/80 hover:border-white/30 transition-colors duration-200 disabled:opacity-40"
              >
                저장
              </button>
            </Section>
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-4 pb-2 border-b border-white/[0.06]">
        {title}
      </p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  )
}

function Field({ label, value, multiline }: { label: string; value: string; multiline?: boolean }) {
  return (
    <div className="flex gap-4">
      <span className="font-sans text-[10px] tracking-wider text-white/20 uppercase w-20 shrink-0 pt-0.5">{label}</span>
      <span className={`font-sans text-sm text-white/60 ${multiline ? 'leading-relaxed' : ''}`}>{value}</span>
    </div>
  )
}

function fmt(iso: string) {
  return new Date(iso).toLocaleString('ko-KR', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  })
}
