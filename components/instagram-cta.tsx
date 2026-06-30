'use client'

export function InstagramCTA() {
  return (
    <section className="relative bg-black py-32 md:py-44 px-6 border-t-0">
      <div className="chrome-divider" />
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-10">

        <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">
          Follow
        </p>

        <a
          href="https://www.instagram.com/youngblack_2021"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-7"
          aria-label="Follow YOUNG BLACK on Instagram"
        >
          <svg
            width="26" height="26" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white/20 group-hover:text-white/50 transition-colors duration-700"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
          </svg>

          <h2 className="font-heading text-4xl md:text-6xl lg:text-[5rem] font-light text-white/70 group-hover:text-white leading-none tracking-tight transition-colors duration-700">
            @youngblack_2021
          </h2>

          <div className="flex items-center gap-3 text-white/20 group-hover:text-white/50 transition-colors duration-700">
            <span className="font-sans text-[9px] tracking-ultra uppercase">Follow on Instagram</span>
            <span className="w-5 h-px bg-current transition-all duration-500 group-hover:w-9" />
          </div>
        </a>

        <p className="font-sans text-[11px] text-white/15 max-w-[260px] leading-[1.9] mt-2">
          최신 공지, 비하인드, 그리고 다음 YOUNG BLACK 소식을 가장 먼저 확인하세요.
        </p>
      </div>
    </section>
  )
}
