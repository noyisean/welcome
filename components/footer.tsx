export function Footer() {
  return (
    <footer className="relative bg-black px-6 border-t-0">
      <div className="chrome-divider" />
      <div className="max-w-5xl mx-auto py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <p className="font-heading text-base font-light text-white/50 tracking-widest">
            YOUNG BLACK
          </p>
          <p className="font-sans text-[9px] tracking-ultra text-white/15 uppercase">
            Private Social Brand — 20 – 21 Only
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-7 md:gap-9">
            <li>
              <a href="https://www.instagram.com/youngblack_2021" target="_blank" rel="noopener noreferrer"
                className="font-sans text-[9px] tracking-ultra text-white/20 uppercase hover:text-white/60 transition-colors duration-400">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="font-sans text-[9px] tracking-ultra text-white/20 uppercase hover:text-white/60 transition-colors duration-400">
                Privacy
              </a>
            </li>
            <li>
              <a href="#" className="font-sans text-[9px] tracking-ultra text-white/20 uppercase hover:text-white/60 transition-colors duration-400">
                Terms
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="max-w-5xl mx-auto pb-10 border-t border-white/[0.04] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-8">
        <p className="font-sans text-[9px] text-white/10">
          &copy; {new Date().getFullYear()} YOUNG BLACK. All rights reserved.
        </p>
        <p className="font-heading text-xs italic text-white/8">
          분위기는 우연히 만들어지지 않습니다.
        </p>
      </div>
    </footer>
  )
}
