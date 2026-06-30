'use client'

import { useEffect, useRef } from 'react'

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.disconnect() } },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return ref
}

const pillars = [
  {
    en: 'Quality over Quantity.',
    kr: '숫자보다 깊이',
    body: '많은 사람이 아닌, 맞는 사람들과의 경험. 소규모이기 때문에 가능한 밀도가 있습니다.',
  },
  {
    en: 'Privacy before Popularity.',
    kr: '유명세 이전의 프라이버시',
    body: '장소는 공개되지 않습니다. 행사 후기도 허가 없이 공유되지 않습니다. 이 공간은 당신의 것입니다.',
  },
  {
    en: 'Atmosphere before Attention.',
    kr: '주목보다 분위기',
    body: '누군가에게 잘 보이려는 공간이 아닙니다. 그냥, 있는 것만으로도 충분한 밤입니다.',
  },
  {
    en: 'Fashion before Trends.',
    kr: '트렌드 이전의 패션',
    body: '유행을 따르는 것이 아니라, 자신만의 시각 언어를 가진 사람들을 위한 공간입니다.',
  },
  {
    en: 'Same Generation.',
    kr: '같은 세대',
    body: '20세와 21세. 지금 이 시간을 함께 살고 있는 사람들만이 만들 수 있는 장면이 있습니다.',
  },
  {
    en: 'Curated, Always.',
    kr: '모든 것은 설계됩니다',
    body: '음악, 공간, 빛, 사람. YOUNG BLACK의 모든 요소는 의도적으로 선택됩니다.',
  },
]

function PillarCard({ item, delay }: { item: typeof pillars[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setTimeout(() => el.classList.add('revealed'), delay); observer.disconnect() }
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      className="pillar-card opacity-0 translate-y-6 transition-all duration-1000 ease-out group flex flex-col gap-5 p-8 md:p-10 border border-white/[0.06] hover:border-white/[0.14] bg-[#070707] transition-colors duration-700"
    >
      <style>{`.pillar-card.revealed { opacity: 1 !important; transform: translateY(0) !important; }`}</style>
      <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">{item.kr}</p>
      <h3 className="font-heading text-2xl md:text-3xl font-light text-white leading-snug">{item.en}</h3>
      <div className="chrome-divider w-8 group-hover:w-14 transition-all duration-600" style={{ opacity: 0.5 }} />
      <p className="font-sans text-[0.8125rem] text-white/35 leading-[1.85]">{item.body}</p>
    </div>
  )
}

export function WhyYB() {
  const headingRef = useReveal(0.1)

  return (
    <section className="relative bg-black py-32 md:py-52 px-6 border-t-0">
      <div className="chrome-divider" />
      <style>{`
        .why-heading { opacity: 0; transform: translateY(24px); transition: opacity 1.3s ease, transform 1.3s ease; }
        .why-heading.revealed { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="max-w-5xl mx-auto">
        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-24 md:mb-36">
          Why Young Black
        </p>

        <div ref={headingRef} className="why-heading mb-20 md:mb-28">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-white leading-[1.05] text-balance max-w-2xl">
            Built for those who feel before they think.
          </h2>
          <p className="mt-6 font-sans text-sm text-white/25 leading-relaxed max-w-sm">
            YOUNG BLACK은 이유가 필요 없는 사람들을 위한 브랜드입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04]">
          {pillars.map((p, i) => (
            <PillarCard key={p.en} item={p} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
