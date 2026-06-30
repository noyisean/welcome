import Link from 'next/link'

interface Props {
  searchParams: Promise<{ number?: string; waitlist?: string }>
}

export default async function ReservationSuccess({ searchParams }: Props) {
  const { number, waitlist } = await searchParams
  const isWaitlist = waitlist === 'true'

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center flex flex-col items-center gap-10">
        {/* Vertical chrome line */}
        <div className="chrome-line-v h-20" />

        <div className="flex flex-col gap-4">
          <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">
            {isWaitlist ? 'Waitlist' : 'Reservation Confirmed'}
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-light text-white leading-tight text-balance">
            {isWaitlist
              ? '대기자 명단에 등록되었습니다.'
              : '신청이 완료되었습니다.'}
          </h1>
        </div>

        <div className="chrome-divider w-12 mx-auto" style={{ opacity: 0.5 }} />

        {number && (
          <div className="flex flex-col gap-1.5">
            <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">
              예약 번호
            </p>
            <p className="font-sans text-lg text-white/70 tracking-wider">{number}</p>
          </div>
        )}

        <div className="flex flex-col gap-3 max-w-xs">
          {isWaitlist ? (
            <p className="font-sans text-[0.8125rem] text-white/30 leading-[1.9]">
              현재 정원이 마감되었습니다.<br />
              취소자 발생 시 대기 순서대로<br />
              Instagram DM으로 안내 드립니다.
            </p>
          ) : (
            <p className="font-sans text-[0.8125rem] text-white/30 leading-[1.9]">
              입금 확인 후<br />
              Instagram DM 또는 문자로<br />
              최종 안내를 보내드립니다.
            </p>
          )}
        </div>

        <Link
          href="/"
          className="font-sans text-[9px] tracking-ultra text-white/25 uppercase border-b border-white/10 pb-0.5 hover:text-white/60 hover:border-white/30 transition-colors duration-300"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  )
}
