"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Leaf } from "lucide-react"

export default function FarmerForm() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    farmLocation: "",
    farmSize: "",
    experience: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for registering! We will be in touch soon.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
          <h1 className="text-3xl font-light text-gray-600 mb-12 text-center">Farmer registration</h1>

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

            {/* Email and Location */}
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
                <label htmlFor="farmLocation" className="block text-sm text-gray-500 mb-2">
                  Farm Location
                </label>
                <input
                  type="text"
                  id="farmLocation"
                  name="farmLocation"
                  value={formData.farmLocation}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                />
              </div>
            </div>

            {/* Farm details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="farmSize" className="block text-sm text-gray-500 mb-2">
                  Farm Size (hectares)
                </label>
                <input
                  type="number"
                  id="farmSize"
                  name="farmSize"
                  value={formData.farmSize}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                />
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm text-gray-500 mb-2">
                  Experience Level
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/60 border-none rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9ca896]"
                >
                  <option value="">Select...</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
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
