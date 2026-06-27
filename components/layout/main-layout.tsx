import type { ReactNode } from 'react'
import { Navbar } from './navbar'
import { Footer } from './footer'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f1e] to-[#0a0a0a] overflow-x-hidden">
      {/* Premium Layered Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Aurora gradient layer 1 - Top */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/20 via-blue-500/10 to-transparent rounded-full blur-3xl opacity-30 animate-pulse" />
        
        {/* Aurora gradient layer 2 - Top right */}
        <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-500/15 to-transparent rounded-full blur-3xl opacity-25" style={{ animationName: 'float', animationDuration: '6s', animationIterationCount: 'infinite' }} />
        
        {/* Aurora gradient layer 3 - Bottom left */}
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-gradient-to-tr from-purple-600/10 to-transparent rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Aurora gradient layer 4 - Bottom right */}
        <div className="absolute -bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-tl from-blue-500/5 to-transparent rounded-full blur-3xl opacity-15" />
        
        {/* Subtle grid texture overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.03)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />
        
        {/* Grain texture */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect fill=%22%23000000%22 width=%22100%22 height=%22100%22/><filter id=%22noise%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 result=%22noise%22/></filter><rect width=%22100%22 height=%22100%22 fill=%22white%22 opacity=%220.02%22 filter=%22url(%23noise)%22/></svg>')] opacity-40" />
      </div>

      <Navbar />
      <main className="relative z-10 pt-20">{children}</main>
      <Footer />
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(10px); }
        }
      `}</style>
    </div>
  )
}
