"use client"
import Link from "next/link"
import { Leaf, ArrowRight, Globe, Sprout } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900 text-white selection:bg-emerald-500/30">
      {/* Modern gradient background with darker, richer tones */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/50 via-slate-900 to-slate-950" />

      {/* Animated gradient orbs for depth - Slower, more subtle movement */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full mix-blend-screen blur-3xl animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-teal-500/10 rounded-full mix-blend-screen blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-10%] left-[20%] w-[45rem] h-[45rem] bg-cyan-500/10 rounded-full mix-blend-screen blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Elegant grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header - Glassmorphism */}
        <header className="flex items-center justify-between px-8 py-6 backdrop-blur-sm border-b border-white/5 fixed w-full top-0 z-50">
          <div className="flex items-center gap-2 group cursor-pointer">
            <span className="text-xl font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              AlgaeLoc.
            </span>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            {['About', 'Technology', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 hover:scale-105"
              >
                {item}
              </Link>
            ))}
            <Link
              href="/admin/login"
              className="px-5 py-2 text-sm font-medium text-emerald-400 border border-emerald-500/30 rounded-full hover:bg-emerald-500/10 transition-all"
            >
              Admin
            </Link>
          </nav>
        </header>

        {/* Main content - Hero Section */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 relative mt-20">
          <div className="max-w-5xl mx-auto text-center space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Sprout className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-300 uppercase tracking-wider">Sustainable Future</span>
            </div>

            {/* Hero Title with gradient text */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/50 animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-both leading-[1.1]">
              Transforming food systems <br />
              <span className="italic font-light text-emerald-400">through transparency</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300/80 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both">
              Connect with a global network of sustainable algae farmers and forward-thinking investors to build a greener, more resilient planet.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300 fill-mode-both">
              <Link
                href="/investor-form"
                className="group relative w-full sm:w-auto overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10b981_0%,#047857_50%,#10b981_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm font-medium text-white transition-all backdrop-blur-3xl group-hover:bg-slate-950/90 gap-2">
                  Join as Investor
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/farmer-form"
                className="group flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white transition-all bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 w-full sm:w-auto"
              >
                <Globe className="w-4 h-4 text-emerald-400" />
                Join as Farmer
              </Link>
            </div>
          </div>
        </main>

        {/* Footer info */}
        <footer className="w-full py-8 text-center text-slate-500 text-sm animate-in fade-in duration-1000 delay-500">
          <p>© 2024 AlgaeLoc. Empowering the Bio-Revolution.</p>
        </footer>
      </div>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
