'use client'

import { useEffect, useRef } from 'react'

function useReveal(threshold = 0.1) {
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

const moments = [
  {
    label: 'Arrival',
    en: 'The first impression stays.',
    kr: '공간에 들어서는 순간, 이미 시작됩니다.',
  },
  {
    label: 'Atmosphere',
    en: 'Something you can only feel.',
    kr: '말로 설명할 수 없는 것들이 방을 채웁니다.',
  },
  {
    label: 'Conversation',
    en: 'Real connections happen quietly.',
    kr: '진짜 연결은 억지로 만들어지지 않습니다.',
  },
  {
    label: 'Music',
    en: 'A sound that marks the night.',
    kr: '그날 밤의 감정을 기억하게 하는 사운드.',
  },
  {
    label: 'Memory',
    en: 'You will leave different.',
    kr: '처음과 같은 사람으로 나가지 않습니다.',
  },
]

export function Experience() {
  const headingRef = useReveal(0.1)

  return (
    <section className="relative bg-black py-32 md:py-52 px-6 border-t-0">
      <div className="chrome-divider" />
      <style>{`
        .reveal-item {
          opacity: 0; transform: translateX(-20px);
          transition: opacity 1s ease, transform 1s ease;
        }
        .reveal-item.revealed { opacity: 1; transform: translateX(0); }
        .heading-reveal {
          opacity: 0; transform: translateY(24px);
          transition: opacity 1.3s ease, transform 1.3s ease;
        }
        .heading-reveal.revealed { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="max-w-5xl mx-auto">
        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-24 md:mb-36">
          The Experience
        </p>

        <div ref={headingRef} className="heading-reveal mb-24 md:mb-36">
          <h2 className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] font-light text-white leading-[1.02] text-balance max-w-3xl">
            A night that was never meant to be ordinary.
          </h2>
          <p className="mt-6 font-sans text-sm text-white/25 leading-relaxed max-w-sm">
            경험은 일정표가 아닙니다. 느끼는 것입니다.
          </p>
        </div>

        <div className="flex flex-col">
          {moments.map((m, i) => (
            <ExperienceItem key={m.label} item={m} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceItem({
  item, delay,
}: {
  item: { label: string; en: string; kr: string }
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('revealed'), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      className="reveal-item group flex items-start gap-8 md:gap-14 py-9 md:py-11 border-b border-white/[0.06] hover:border-white/[0.12] transition-colors duration-700"
    >
      <span className="font-sans text-[9px] tracking-ultra text-white/15 uppercase pt-1.5 w-16 shrink-0">
        {item.label}
      </span>
      <div className="flex flex-col gap-2.5">
        <p className="font-heading text-2xl md:text-[1.75rem] font-light text-white/80 group-hover:text-white transition-colors duration-600 leading-snug">
          {item.en}
        </p>
        <p className="font-sans text-[0.8125rem] text-white/25 leading-relaxed">
          {item.kr}
        </p>
      </div>
    </div>
  )
}
