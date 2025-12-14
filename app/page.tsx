"use client"
import Link from "next/link"
import { Leaf } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900" />
      
      {/* Animated gradient orbs for depth */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl animate-blob" />
        <div className="absolute top-0 -right-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000" />
      </div>
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-white" />
            <span className="text-xl font-normal text-white">AlgaeBz</span>
          </div>
          <nav className="flex gap-8">
            <Link href="/about" className="text-white hover:text-white/80 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-white hover:text-white/80 transition-colors">
              Contact
            </Link>
          </nav>
        </header>

        {/* Main content */}
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          <h1 className="text-4xl md:text-5xl font-light text-white mb-16 text-center max-w-4xl">
            Transforming food systems through transparency
          </h1>

          <div className="flex gap-6">
            <Link
              href="/investor-form"
              className="px-12 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded transition-colors text-base"
            >
              investor
            </Link>
            <Link
              href="/farmer-form"
              className="px-12 py-3 bg-white hover:bg-gray-100 text-gray-800 rounded transition-colors text-base"
            >
              farmer
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
