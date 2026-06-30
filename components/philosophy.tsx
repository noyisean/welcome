'use client'

import { useEffect, useRef } from 'react'

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('revealed'); observer.disconnect() }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return ref
}

function PhilosophyBlock({
  index, en, kr, body,
}: {
  index: string; en: string; kr?: string; body: React.ReactNode
}) {
  const ref = useReveal()
  return (
    <div ref={ref} className="philosophy-block opacity-0 translate-y-10 transition-all duration-1000 ease-out">
      <div className="flex items-start gap-8 md:gap-16">
        <span className="font-sans text-[9px] tracking-ultra text-white/15 uppercase pt-2 shrink-0 w-6 text-right">
          {index}
        </span>
        <div className="flex flex-col gap-6">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.75rem] font-light text-white leading-[1.05] text-balance whitespace-pre-line">
            {en}
          </h2>
          {kr && (
            <p className="font-sans text-[10px] tracking-widest-plus text-white/20 uppercase -mt-2">
              {kr}
            </p>
          )}
          <div className="w-12 chrome-divider" style={{ opacity: 0.65 }} />
          <div className="font-sans text-sm md:text-[0.9375rem] text-white/40 leading-[1.85] max-w-lg space-y-3">
            {body}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Philosophy() {
  return (
    <section className="relative bg-black py-32 md:py-52 px-6 border-t-0">
      <div className="chrome-divider" />
      <style>{`
        .philosophy-block.revealed { opacity: 1 !important; transform: translateY(0) !important; }
      `}</style>

      <div className="max-w-5xl mx-auto mb-24 md:mb-36">
        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">
          Brand Philosophy
        </p>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col gap-28 md:gap-44">
        <PhilosophyBlock
          index="01"
          en="Not for Everyone."
          kr="모두를 위한 공간은 아닙니다."
          body={
            <>
              <p>
                분위기는 우연히 만들어지지 않습니다.
              </p>
              <p>
                YOUNG BLACK은 패션과 감각을 공유하는 사람들이 하나의 장면을 함께 완성하는 프라이빗 소셜 브랜드입니다. 입장권이 아닌, 하나의 선택입니다.
              </p>
            </>
          }
        />

        <PhilosophyBlock
          index="02"
          en={`We don't gather people.\nWe curate atmosphere.`}
          body={
            <>
              <p>
                우리는 사람을 모으지 않습니다. 우리는 분위기를 설계합니다.
              </p>
              <p>
                같은 시간대를 살고 있는 사람들이 같은 공간에서 같은 감각을 나눌 때, 무언가가 시작됩니다. YOUNG BLACK은 그 시작을 만드는 브랜드입니다.
              </p>
            </>
          }
        />

        <PhilosophyBlock
          index="03"
          en="Black is the Language."
          kr="블랙은 우리의 시각 언어입니다."
          body={
            <>
              <p>
                드레스코드는 규칙이 아닙니다. 공유된 미감입니다.
              </p>
              <p>
                블랙을 중심으로, 당신의 방식대로 표현하세요. 분위기는 우리 모두가 함께 완성합니다.
              </p>
            </>
          }
        />
      </div>
    </section>
  )
}
