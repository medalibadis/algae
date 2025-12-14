import Link from "next/link"
import { Leaf, Mail, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e8f0e5] to-[#f5f9f3]">
      <header className="flex items-center justify-between p-6 bg-white/40 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-emerald-600" />
          <span className="text-2xl font-light text-gray-700 tracking-wide">Algae</span>
        </Link>
        <nav className="flex gap-8">
          <Link href="/about" className="text-gray-600 hover:text-gray-800 transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-gray-800 font-medium transition-colors">
            Contact
          </Link>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-light text-gray-800 mb-12">Get in Touch</h1>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-[#9ca896] mt-1" />
              <div>
                <h3 className="font-medium text-gray-800 mb-2">Email</h3>
                <p className="text-gray-600">contact@algae-platform.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#9ca896] mt-1" />
              <div>
                <h3 className="font-medium text-gray-800 mb-2">Location</h3>
                <p className="text-gray-600">
                  Serving Africa and the Middle East
                  <br />
                  Building sustainable food systems globally
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/60 p-8 rounded-sm">
            <h2 className="text-2xl font-light text-gray-800 mb-6">Quick Links</h2>
            <div className="space-y-4">
              <Link href="/investor-form" className="block text-[#9ca896] hover:text-[#8a9780] transition-colors">
                → Investor Registration
              </Link>
              <Link href="/farmer-form" className="block text-[#9ca896] hover:text-[#8a9780] transition-colors">
                → Farmer Registration
              </Link>
              <Link href="/about" className="block text-[#9ca896] hover:text-[#8a9780] transition-colors">
                → Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
