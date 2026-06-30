'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from '@/app/actions/auth'

const NAV = [
  { href: '/admin',            label: 'Overview'     },
  { href: '/admin/reservations', label: 'Reservations' },
  { href: '/admin/events',     label: 'Events'       },
  { href: '/admin/settings',   label: 'Settings'     },
]

export function AdminSidebar({ email }: { email: string }) {
  const path = usePathname()

  return (
    <aside className="w-56 shrink-0 border-r border-white/[0.06] bg-[#080808] flex flex-col min-h-screen sticky top-0">
      {/* Brand */}
      <div className="px-6 py-7 border-b border-white/[0.06]">
        <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase mb-1">Young Black</p>
        <p className="font-sans text-xs text-white/50 font-medium">Admin</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 flex flex-col gap-0.5">
        {NAV.map(({ href, label }) => {
          const active = href === '/admin' ? path === '/admin' : path.startsWith(href)
          return (
            <Link
              key={href} href={href}
              className={`px-3 py-2.5 font-sans text-[11px] tracking-wider rounded-sm transition-colors duration-200 ${
                active
                  ? 'text-white bg-white/[0.07]'
                  : 'text-white/35 hover:text-white/70 hover:bg-white/[0.03]'
              }`}
            >
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User + sign out */}
      <div className="px-6 py-5 border-t border-white/[0.06] flex flex-col gap-3">
        <p className="font-sans text-[10px] text-white/25 truncate">{email}</p>
        <form action={signOut}>
          <button
            type="submit"
            className="font-sans text-[10px] tracking-wider text-white/25 hover:text-white/60 transition-colors duration-200 uppercase"
          >
            Sign out
          </button>
        </form>
      </div>
    </aside>
  )
}
