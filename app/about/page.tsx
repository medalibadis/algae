import Link from "next/link"
import { Leaf } from "lucide-react"

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e8f0e5] to-[#f5f9f3]">
      <header className="flex items-center justify-between p-6 bg-white/40 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-emerald-600" />
          <span className="text-2xl font-light text-gray-700 tracking-wide">Algae</span>
        </Link>
        <nav className="flex gap-8">
          <Link href="/about" className="text-gray-800 font-medium transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-800 transition-colors">
            Contact
          </Link>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-light text-gray-800 mb-8">About Algae</h1>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p className="text-lg">
            Algae-based proteins represent a promising solution to reduce the environmental impact of food systems and
            support the transition away from high-emission animal proteins.
          </p>

          <p>
            However, despite their scientific potential, algae farming remains largely underdeveloped in many regions,
            particularly in Africa and the Middle East, due to a lack of trust, verification, and clear incentives.
          </p>

          <p>
            Farmers are not rewarded for their environmental contribution, governments lack reliable monitoring tools,
            and consumers remain skeptical of unfamiliar food sources.
          </p>

          <div className="bg-white/60 p-8 rounded-sm my-8">
            <h2 className="text-2xl font-light text-gray-800 mb-4">Our Mission</h2>
            <p>
              The core challenge is not producing algae, but creating a transparent and credible system that can
              measure, verify, and communicate its environmental and food-system value in order to accelerate adoption
              and market integration.
            </p>
          </div>

          <p>
            We're building the trust infrastructure needed to transform algae farming from an underutilized resource
            into a mainstream sustainable protein solution.
          </p>
        </div>
      </div>
    </div>
  )
}
