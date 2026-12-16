import type { ReactNode } from 'react'
import { Navbar } from './navbar'
import { Footer } from './footer'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0b0b14] text-white">
      {/* Background: soft glows and a faint grid */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <Navbar />
      <main className="relative z-10 pt-16">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
