import type { ReactNode } from 'react'
import { Navbar } from './navbar'
import { Footer } from './footer'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f7f7fb] text-slate-900">
      {/* Background: soft colour washes and a faint dot grid */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-violet-300/25 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-pink-200/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.07)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      </div>

      <Navbar />
      <main className="relative z-10 pt-16">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
