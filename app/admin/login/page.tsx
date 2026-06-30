'use client'

import { useActionState } from 'react'
import { signIn } from '@/app/actions/auth'

const initialState = { error: undefined as string | undefined }

export default function AdminLogin() {
  const [state, formAction, pending] = useActionState(signIn, initialState)

  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-6">
      <div className="w-full max-w-sm flex flex-col gap-10">

        {/* Brand mark */}
        <div className="flex flex-col gap-2">
          <p className="font-sans text-[9px] tracking-ultra text-white/20 uppercase">Young Black</p>
          <h1 className="font-heading text-3xl font-light text-white">Admin</h1>
        </div>

        <div className="chrome-divider" />

        <form action={formAction} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-sans text-[9px] tracking-ultra text-white/25 uppercase">
              Email
            </label>
            <input
              id="email" name="email" type="email" required autoComplete="email"
              className="w-full bg-transparent border-b border-white/[0.08] hover:border-white/25 focus:border-white/40 outline-none py-3.5 font-sans text-sm text-white placeholder:text-white/15 transition-colors duration-300"
              placeholder="admin@youngblack.kr"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-sans text-[9px] tracking-ultra text-white/25 uppercase">
              Password
            </label>
            <input
              id="password" name="password" type="password" required autoComplete="current-password"
              className="w-full bg-transparent border-b border-white/[0.08] hover:border-white/25 focus:border-white/40 outline-none py-3.5 font-sans text-sm text-white placeholder:text-white/15 transition-colors duration-300"
              placeholder="••••••••"
            />
          </div>

          {state.error && (
            <p className="font-sans text-xs text-red-400/80 border border-red-400/20 px-4 py-3 bg-red-400/[0.04]">
              {state.error}
            </p>
          )}

          <button
            type="submit" disabled={pending}
            className="mt-2 w-full py-4 font-sans text-[10px] tracking-ultra uppercase border border-white/20 text-white/70 hover:text-black relative overflow-hidden group transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-in-out" aria-hidden />
            <span className="relative">{pending ? '로그인 중...' : '로그인'}</span>
          </button>
        </form>
      </div>
    </main>
  )
}
