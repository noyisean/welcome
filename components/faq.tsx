'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Who can attend?',
    a: '20세 또는 21세인 분만 신청 가능합니다. 현장에서 나이 확인이 요청될 수 있습니다.',
  },
  {
    q: 'What exactly is YOUNG BLACK?',
    a: 'YOUNG BLACK은 패션과 분위기를 공유하는 20–21세를 위한 프라이빗 소셜 브랜드입니다. 소개팅 행사가 아닙니다. 같은 감각을 가진 사람들이 하나의 공간을 경험하는 것입니다.',
  },
  {
    q: 'Where is the venue?',
    a: '장소는 예약 확정자에게만 개별 안내됩니다. 입금 확인 후 Instagram DM 또는 문자로 안내드립니다.',
  },
  {
    q: 'What does the dress code mean?',
    a: '블랙이 중심 시각 언어입니다. 올블랙을 강요하지 않습니다. 블랙을 기반으로 당신만의 방식으로 표현하세요. 자유로운 자기표현을 환영합니다.',
  },
  {
    q: 'How will I know if I am confirmed?',
    a: '입금 확인 후 최종 예약 확정 안내를 드립니다. 미확정자에게도 별도로 안내드립니다.',
  },
  {
    q: 'What is the refund policy?',
    a: '환불은 행사별 정책에 따라 안내됩니다. 신청 시 정확한 환불 계좌를 입력해 주세요.',
  },
]

export function FAQ() {
  return (
    <section className="relative bg-black py-32 md:py-52 px-6 border-t-0">
      <div className="chrome-divider" />
      <div className="max-w-2xl mx-auto">
        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase mb-8">
          FAQ
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-light text-white leading-[1.05] mb-20 md:mb-28">
          Questions.
        </h2>

        <div className="flex flex-col">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`border-b transition-colors duration-500 ${open ? 'border-white/[0.1]' : 'border-white/[0.05]'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-6 py-7 text-left group"
        aria-expanded={open}
      >
        <span className="font-heading text-lg md:text-xl font-light text-white/60 group-hover:text-white transition-colors duration-500 leading-snug">
          {faq.q}
        </span>
        <span className={`shrink-0 font-heading text-xl font-light text-white/20 group-hover:text-white/50 transition-all duration-500 mt-0.5 ${open ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-600 ease-in-out ${open ? 'max-h-52 pb-8' : 'max-h-0'}`}>
        <p className="font-sans text-[0.8125rem] text-white/35 leading-[1.9]">
          {faq.a}
        </p>
      </div>
    </div>
  )
}
