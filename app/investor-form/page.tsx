"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function InvestorForm() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    location: "",
    season: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Save to Local Storage
    try {
      const submission = {
        id: Date.now().toString(),
        type: 'investor',
        data: formData,
        submittedAt: new Date().toISOString(),
        status: 'pending',
        isNew: true
      }

      const existingData = localStorage.getItem('algae_submissions')
      const submissions = existingData ? JSON.parse(existingData) : []
      submissions.push(submission)
      localStorage.setItem('algae_submissions', JSON.stringify(submissions))

      console.log("Form saved:", submission)
    } catch (error) {
      console.error("Error saving to local storage", error)
    }

    setIsLoading(false)
    setIsSubmitted(true)

    // Reset form
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      location: "",
      season: "",
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen relative bg-slate-50 overflow-hidden flex items-center justify-center">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-teal-100/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
        </div>

        <div className="relative z-10 w-full max-w-md px-4 animate-in fade-in zoom-in duration-500">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 animate-in zoom-in spin-in-90 duration-700" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Application Received!</h2>
            <p className="text-gray-600 mb-8">
              Thank you for your interest in AlgaeLoc. We have received your details and will be in touch shortly.
            </p>
            <Link href="/">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative bg-slate-50 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-teal-100/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
      </div>

      <div className="relative z-10 px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>

            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-light text-slate-900 tracking-tight">
                AlgaeLoc. Investor
              </h1>
              <p className="text-lg text-slate-600 max-w-xl mx-auto">
                Join our network of sustainable investors and help shape the future of algae farming.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 md:p-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="space-y-6">
                <h2 className="text-xl font-medium text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold">1</span>
                  Personal Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 group">
                    <Label htmlFor="firstname" className="text-slate-600 group-focus-within:text-emerald-600 transition-colors">First Name</Label>
                    <Input
                      id="firstname"
                      name="firstname"
                      placeholder="Jane"
                      value={formData.firstname}
                      onChange={handleChange}
                      required
                      className="bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="lastname" className="text-slate-600 group-focus-within:text-emerald-600 transition-colors">Last Name</Label>
                    <Input
                      id="lastname"
                      name="lastname"
                      placeholder="Smith"
                      value={formData.lastname}
                      onChange={handleChange}
                      required
                      className="bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 group">
                    <Label htmlFor="email" className="text-slate-600 group-focus-within:text-emerald-600 transition-colors">Email Address</Label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <Label htmlFor="phone" className="text-slate-600 group-focus-within:text-emerald-600 transition-colors">Phone Number</Label>
                    <Input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Investment Preferences */}
              <div className="space-y-6 pt-4">
                <h2 className="text-xl font-medium text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold">2</span>
                  Preferences
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-slate-600">Preferred Region</Label>
                    <Select onValueChange={(val) => handleSelectChange("location", val)}>
                      <SelectTrigger className="bg-slate-50 border-slate-200 focus:ring-emerald-500/20">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="norway">Norway</SelectItem>
                        <SelectItem value="denmark">Denmark</SelectItem>
                        <SelectItem value="sweden">Sweden</SelectItem>
                        <SelectItem value="iceland">Iceland</SelectItem>
                        <SelectItem value="netherlands">Netherlands</SelectItem>
                        <SelectItem value="france">France (Coastal)</SelectItem>
                        <SelectItem value="spain">Spain (Coastal)</SelectItem>
                        <SelectItem value="portugal">Portugal</SelectItem>
                        <SelectItem value="italy">Italy</SelectItem>
                        <SelectItem value="greece">Greece</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-600">Preferred Season</Label>
                    <Select onValueChange={(val) => handleSelectChange("season", val)}>
                      <SelectTrigger className="bg-slate-50 border-slate-200 focus:ring-emerald-500/20">
                        <SelectValue placeholder="Select season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spring">Spring (March - May)</SelectItem>
                        <SelectItem value="summer">Summer (June - August)</SelectItem>
                        <SelectItem value="autumn">Autumn (September - November)</SelectItem>
                        <SelectItem value="winter">Winter (December - February)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-medium rounded-lg transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Submit Application
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                <p className="text-center text-xs text-slate-400 mt-4">
                  By submitting this form, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
