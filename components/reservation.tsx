'use client'

import { useActionState, useState } from 'react'
import { submitReservation, type ReservationState } from '@/app/actions/reservation'

interface ReservationProps {
  eventId: string
  ticketBank: string
  ticketAccount: string
  ticketHolder: string
}

const initialState: ReservationState = {}

export function Reservation({ eventId, ticketBank, ticketAccount, ticketHolder }: ReservationProps) {
  const [state, formAction, pending] = useActionState(submitReservation, initialState)
  const [agreed, setAgreed] = useState(false)

  return (
    <section id="reservation" className="relative bg-black py-32 md:py-52 px-6 border-t-0">
      <div className="chrome-divider" />
      <div className="max-w-2xl mx-auto">

        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-8">Reservation</p>
        <h2 className="font-heading text-4xl md:text-6xl font-light text-white leading-[1.05] text-balance mb-5">
          신청하기.
        </h2>
        <p className="font-sans text-[0.8125rem] text-white/30 leading-[1.9] mb-20 md:mb-28 max-w-sm">
          이것은 입장권이 아닙니다.<br />
          YOUNG BLACK의 일부가 되는 첫 번째 순간입니다.
        </p>

        {/* Ticket Info */}
        <div className="mb-16 relative overflow-hidden bg-[#060606]">
          <div className="chrome-divider" />
          <div className="px-7 py-8">
            <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-7">티켓 안내</p>
            <p className="font-sans text-[0.8125rem] text-white/45 leading-[1.85] mb-1.5">
              참가 신청 후 아래 계좌로 티켓 비용을 입금해주세요.
            </p>
            <p className="font-sans text-[0.8125rem] text-white/45 leading-[1.85] mb-7">
              입금 확인 후 예약이 최종 확정됩니다.
            </p>
            <div className="flex flex-col gap-3 border-l border-white/10 pl-6 mb-7">
              {[
                { label: 'Bank',    value: ticketBank },
                { label: 'Account', value: ticketAccount },
                { label: 'Holder',  value: ticketHolder },
              ].map((row) => (
                <div key={row.label} className="flex items-baseline gap-4">
                  <span className="font-sans text-[9px] tracking-ultra text-white/20 uppercase w-16 shrink-0">{row.label}</span>
                  <span className="font-sans text-sm text-white/75 tracking-wide">{row.value}</span>
                </div>
              ))}
            </div>
            <p className="font-sans text-[11px] text-white/25 leading-relaxed">
              행사 장소는 참가 확정자에게만 개별 안내됩니다.
            </p>
          </div>
          <div className="chrome-divider" />
        </div>

        <form action={formAction} className="flex flex-col gap-10">
          <input type="hidden" name="event_id" value={eventId} />

          {/* 신청자 정보 */}
          <fieldset className="flex flex-col gap-7">
            <legend className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-2">신청자 정보</legend>
            <FormField label="성함" sublabel="Name" name="name" type="text" placeholder="홍길동" required />
            <SelectField label="성별" sublabel="Gender" name="gender" required options={[
              { value: '남성', label: '남성' },
              { value: '여성', label: '여성' },
            ]} />
            <SelectField label="나이" sublabel="Age" name="age" required options={[
              { value: '20', label: '20세' },
              { value: '21', label: '21세' },
            ]} />
            <FormField label="전화번호" sublabel="Phone" name="phone" type="tel" placeholder="010-0000-0000" required />
            <FormField label="인스타그램 아이디" sublabel="Instagram" name="instagram" type="text" placeholder="@username" required />
          </fieldset>

          {/* 환불 정보 */}
          <fieldset className="flex flex-col gap-7 pt-10 border-t border-white/[0.06]">
            <legend className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-2">
              환불 정보 <span className="text-white/[0.08] ml-2">Refund Information</span>
            </legend>
            <FormField label="환불 은행" sublabel="Bank" name="refund_bank" type="text" placeholder="은행명" required />
            <FormField label="환불 계좌번호" sublabel="Account Number" name="refund_account" type="text" placeholder="계좌번호" required />
            <FormField label="예금주" sublabel="Account Holder" name="account_holder" type="text" placeholder="예금주 성함" required />
          </fieldset>

          {/* 지원 동기 */}
          <fieldset className="flex flex-col gap-3 pt-10 border-t border-white/[0.06]">
            <legend className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-2">
              지원 동기 <span className="text-white/[0.08] ml-2">Optional</span>
            </legend>
            <textarea
              name="motivation" rows={3}
              placeholder="자유롭게 작성해 주세요."
              className="w-full bg-transparent border-b border-white/[0.08] hover:border-white/25 focus:border-white/35 outline-none py-3.5 font-sans text-sm text-white placeholder:text-white/15 transition-colors duration-300 resize-none"
            />
          </fieldset>

          {/* 중요사항 */}
          <div className="p-7 border border-white/[0.06] bg-[#070707]">
            <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-5">중요사항</p>
            <ul className="flex flex-col gap-3">
              {[
                '20~21세만 신청 가능합니다.',
                '입금 확인 후 예약이 확정됩니다.',
                '행사 장소는 참가 확정자에게만 안내됩니다.',
                '허위 정보 입력 시 신청이 취소될 수 있습니다.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="text-white/15 text-xs mt-0.5 shrink-0">—</span>
                  <span className="font-sans text-xs text-white/35 leading-[1.8]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Error */}
          {state.error && (
            <p className="font-sans text-xs text-red-400/80 border border-red-400/20 px-5 py-4 bg-red-400/5">
              {state.error}
            </p>
          )}

          {/* 개인정보 동의 */}
          <label className="flex items-start gap-4 cursor-pointer group">
            <button
              type="button" role="checkbox" aria-checked={agreed}
              onClick={() => setAgreed(!agreed)}
              className={`mt-0.5 w-4 h-4 border shrink-0 flex items-center justify-center transition-colors duration-300 ${
                agreed ? 'border-white/50 bg-white' : 'border-white/15 bg-transparent'
              }`}
            >
              {agreed && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <span className="font-sans text-[11px] text-white/35 leading-relaxed group-hover:text-white/55 transition-colors duration-300">
              개인정보 수집 및 이용에 동의합니다.{' '}
              <span className="text-white/15">(필수)</span>
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit" disabled={!agreed || pending}
            className={`mt-2 w-full py-6 font-sans text-[10px] tracking-ultra uppercase transition-all duration-500 relative overflow-hidden group ${
              agreed && !pending
                ? 'border border-white/30 text-white/80 hover:text-black cursor-pointer'
                : 'border border-white/[0.08] text-white/15 cursor-not-allowed'
            }`}
          >
            {agreed && !pending && (
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-in-out" aria-hidden />
            )}
            <span className="relative">{pending ? '처리 중...' : '신청하기'}</span>
          </button>
        </form>
      </div>
    </section>
  )
}

function FormField({
  label, sublabel, name, type, placeholder, required,
}: {
  label: string; sublabel: string; name: string; type: string
  placeholder: string; required?: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-sans text-[9px] tracking-ultra text-white/25 uppercase">
        {label} <span className="text-white/10 ml-1">{sublabel}</span>
      </label>
      <input
        id={name} name={name} type={type} placeholder={placeholder} required={required}
        className="w-full bg-transparent border-b border-white/[0.08] hover:border-white/25 focus:border-white/35 outline-none py-3.5 font-sans text-sm text-white placeholder:text-white/15 transition-colors duration-300"
      />
    </div>
  )
}

function SelectField({
  label, sublabel, name, required, options,
}: {
  label: string; sublabel: string; name: string; required?: boolean
  options: { value: string; label: string }[]
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-sans text-[9px] tracking-ultra text-white/25 uppercase">
        {label} <span className="text-white/10 ml-1">{sublabel}</span>
      </label>
      <select
        id={name} name={name} required={required} defaultValue=""
        className="w-full bg-transparent border-b border-white/[0.08] hover:border-white/25 focus:border-white/35 outline-none py-3.5 font-sans text-sm text-white transition-colors duration-300 appearance-none cursor-pointer"
      >
        <option value="" disabled className="bg-black text-white/30">선택하세요</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-black text-white">{o.label}</option>
        ))}
      </select>
    </div>
  )
}
