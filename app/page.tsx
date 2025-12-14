"use client"
import Link from "next/link"
import { Leaf } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background map */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-sm"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=1080&width=1920&query=world+map+with+blue+oceans+and+green+continents)",
          filter: "blur(4px) brightness(1.1)",
        }}
      />

      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-white/20" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-emerald-600" />
            <span className="text-2xl font-light text-white tracking-wide">Algae</span>
          </div>
          <nav className="flex gap-8">
            <Link href="/about" className="text-white/90 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-white/90 hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/admin/login" className="text-white/90 hover:text-white transition-colors">
              Admin
            </Link>
          </nav>
        </header>

        {/* Main content */}
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          <h1 className="text-4xl md:text-5xl font-light text-white/90 mb-16 text-center">
            Building Trust in Sustainable Protein
          </h1>

          <div className="flex gap-6">
            <Link
              href="/investor-form"
              className="px-12 py-4 bg-[#9ca896] hover:bg-[#8a9780] text-white rounded-sm transition-colors text-lg"
            >
              investor
            </Link>
            <Link
              href="/farmer-form"
              className="px-12 py-4 bg-white hover:bg-gray-50 text-gray-800 rounded-sm transition-colors text-lg"
            >
              farmer
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
