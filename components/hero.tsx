'use client'

import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-black">

      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Chrome ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 50%, rgba(200,200,200,0.045) 0%, transparent 70%)',
        }}
      />

      {/* Floating chrome orbs */}
      <div
        className="chrome-orb absolute pointer-events-none"
        style={{
          width: 220, height: 220, borderRadius: '50%',
          top: '12%', left: '8%',
          background: 'radial-gradient(circle at 38% 36%, rgba(255,255,255,0.14) 0%, rgba(180,180,180,0.06) 40%, transparent 70%)',
          filter: 'blur(1px)',
        }}
      />
      <div
        className="chrome-orb-delayed absolute pointer-events-none"
        style={{
          width: 140, height: 140, borderRadius: '50%',
          bottom: '18%', right: '10%',
          background: 'radial-gradient(circle at 40% 35%, rgba(255,255,255,0.12) 0%, rgba(160,160,160,0.05) 45%, transparent 70%)',
          filter: 'blur(0.5px)',
        }}
      />

      {/* Top chrome rule */}
      <div className="fade-in delay-100 absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6">
        <div className="chrome-divider mt-0" />
      </div>

      {/* Top label */}
      <div className="fade-in delay-100 mb-10 md:mb-14 flex flex-col items-center gap-3">
        <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase text-center">
          Private Social Brand
        </p>
        <div className="chrome-line-v h-6" />
      </div>

      {/* Logo */}
      <div className="fade-in delay-300 relative w-full max-w-[460px] md:max-w-[580px] lg:max-w-[680px] aspect-square mx-auto">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/KakaoTalk_20260629_201838138.png-7WGOqDRC8fSB0NFi1pYztocXU2Ezbi.jpeg"
          alt="YOUNG BLACK"
          fill
          className="object-contain"
          priority
        />
        {/* Cinematic light sweep */}
        <div className="hero-light-sweep absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '45%', height: '100%',
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0.08) 70%, transparent 100%)',
            filter: 'blur(4px)',
          }} />
        </div>
        <div className="absolute inset-0 pointer-events-none rounded-full" style={{
          boxShadow: '0 0 80px 10px rgba(200,200,200,0.04), 0 0 200px 40px rgba(150,150,150,0.02)',
        }} />
      </div>

      {/* Taglines */}
      <div className="fade-in delay-500 mt-12 md:mt-16 flex flex-col items-center gap-5">
        <p className="font-sans text-[9px] tracking-ultra text-white/25 uppercase text-center">
          20 – 21 Only
        </p>
        <div className="chrome-line-v h-10" />
        <p className="font-heading text-xl md:text-2xl font-light italic text-white/50 text-center tracking-wide max-w-xs text-balance">
          분위기는 우연히 만들어지지 않습니다.
        </p>
      </div>

      {/* CTA */}
      <div className="fade-in delay-700 mt-16 md:mt-20">
        <a
          href="#reservation"
          className="group relative inline-flex items-center gap-5 px-12 py-5 border border-white/15 text-white/70 hover:text-white hover:border-white/50 transition-all duration-700 font-sans text-[10px] tracking-ultra uppercase"
        >
          <span className="absolute inset-x-0 top-0 h-px pointer-events-none" style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2) 50%, transparent)',
          }} />
          <span className="absolute inset-x-0 bottom-0 h-px pointer-events-none" style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06) 50%, transparent)',
          }} />
          <span>신청하기</span>
          <span className="w-5 h-px bg-current transition-all duration-500 group-hover:w-9" />
        </a>
      </div>

      {/* Bottom chrome rule */}
      <div className="fade-in delay-1200 absolute bottom-20 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6">
        <div className="chrome-divider" />
      </div>

      {/* Scroll indicator */}
      <div className="fade-in delay-1200 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="chrome-line-v h-8" />
        <span className="font-sans text-[8px] tracking-ultra text-white/15 uppercase">Scroll</span>
      </div>
    </section>
  )
}
