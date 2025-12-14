"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Leaf } from "lucide-react"

export default function InvestorForm() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission here
    alert("Thank you for your interest! We will contact you soon.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e8f0e5] to-[#f5f9f3]">
      {/* Header */}
      <header className="flex items-center justify-between p-6 bg-white/40 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-emerald-600" />
          <span className="text-2xl font-light text-gray-700 tracking-wide">Algae</span>
        </Link>
        <nav className="flex gap-8">
          <Link href="/about" className="text-gray-600 hover:text-gray-800 transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-800 transition-colors">
            Contact
          </Link>
        </nav>
      </header>

      {/* Form content */}
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-light text-gray-600 mb-12 text-center">Investor form</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstname" className="block text-sm text-gray-500 mb-2">
                  Firstname
                </label>
                <input
                  type="text"
                  id="firstname"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                />
              </div>

              <div>
                <label htmlFor="lastname" className="block text-sm text-gray-500 mb-2">
                  Lastname
                </label>
                <input
                  type="text"
                  id="lastname"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                />
              </div>
            </div>

            {/* Email fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm text-gray-500 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm text-gray-500 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                />
              </div>
            </div>

            {/* Submit button */}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                className="px-16 py-3 bg-[#9ca896] hover:bg-[#8a9780] text-white rounded-sm transition-colors text-lg"
              >
                submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
