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

const styles = [
  { label: 'Minimal',  kr: '미니멀' },
  { label: 'Street',   kr: '스트리트' },
  { label: 'Luxury',   kr: '럭셔리' },
  { label: 'Vintage',  kr: '빈티지' },
  { label: 'Modern',   kr: '모던' },
]

export function DressCode() {
  const headingRef = useReveal(0.1)
  const bodyRef    = useReveal(0.1)

  return (
    <section className="relative bg-black py-32 md:py-52 px-6 border-t-0">
      <div className="chrome-divider" />
      <style>{`
        .dc-reveal { opacity: 0; transform: translateY(24px); transition: opacity 1s ease, transform 1s ease; }
        .dc-reveal.revealed { opacity: 1; transform: translateY(0); }
        .style-pill { opacity: 0; transform: translateY(8px); }
        .style-pill.revealed { opacity: 1; transform: translateY(0); transition: opacity 0.8s ease, transform 0.8s ease; }
        .dc-large { opacity: 0; transform: translateY(20px); transition: opacity 1.3s ease, transform 1.3s ease; }
        .dc-large.revealed { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="max-w-5xl mx-auto">
        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-24 md:mb-36">
          Dress Code
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28">
          {/* Left: Heading */}
          <div ref={headingRef} className="dc-reveal">
            <h2 className="font-heading text-5xl md:text-6xl lg:text-[4.5rem] font-light text-white leading-[1.05] text-balance">
              Black is the Language.
            </h2>
            <div className="mt-10 w-16 chrome-divider" style={{ opacity: 0.75 }} />
            <p className="mt-8 font-sans text-[10px] tracking-widest-plus text-white/20 uppercase">
              Fashion — Self Expression — Atmosphere
            </p>
          </div>

          {/* Right: Body */}
          <div ref={bodyRef} className="dc-reveal flex flex-col justify-center">
            <p className="font-sans text-sm md:text-[0.9375rem] text-white/45 leading-[1.85]">
              블랙은 규칙이 아닙니다.
            </p>
            <p className="font-sans text-sm md:text-[0.9375rem] text-white/45 leading-[1.85] mt-4">
              우리가 공유하는 시각 언어입니다. 머리부터 발끝까지의 올블랙을 요구하지 않습니다. 블랙을 중심으로, 당신만의 방식으로 표현하세요.
            </p>
            <p className="font-sans text-sm md:text-[0.9375rem] text-white/45 leading-[1.85] mt-4">
              분위기는 개인의 스타일이 모여 완성됩니다.
            </p>
            <StylePills />
          </div>
        </div>

        <LargeStatement />
      </div>
    </section>
  )
}

function StylePills() {
  const containerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          container.querySelectorAll('.style-pill').forEach((pill, i) => {
            setTimeout(() => pill.classList.add('revealed'), i * 80)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="mt-10 flex flex-wrap gap-2.5">
      {styles.map((s) => (
        <span
          key={s.label}
          className="style-pill inline-flex flex-col items-center gap-1 px-5 py-3 border border-white/8 hover:border-white/25 transition-colors duration-500 cursor-default"
        >
          <span className="font-sans text-[10px] tracking-widest-plus text-white/60 uppercase">{s.label}</span>
          <span className="font-sans text-[9px] text-white/25">{s.kr}</span>
        </span>
      ))}
    </div>
  )
}

function LargeStatement() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="dc-large mt-32 md:mt-48 text-center">
      <p className="font-heading text-4xl md:text-6xl lg:text-7xl font-light italic text-white/[0.07] leading-tight text-balance">
        &ldquo;패션은 자유롭게.<br className="hidden md:block" /> 분위기는 함께.&rdquo;
      </p>
    </div>
  )
}
