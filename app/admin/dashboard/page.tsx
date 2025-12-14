"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Leaf, Users, MapIcon, BarChart3, LogOut } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type TabType = "clients" | "dashboard" | "map"

// Mock data
const mockSubmissions = [
  { id: 1, name: "John Investor", email: "john@email.com", type: "Investor", date: "2024-01-15" },
  { id: 2, name: "Sarah Farm", email: "sarah@farm.com", type: "Farmer", date: "2024-01-16" },
  { id: 3, name: "Mike Green", email: "mike@invest.com", type: "Investor", date: "2024-01-17" },
  { id: 4, name: "Lisa Ocean", email: "lisa@algae.com", type: "Farmer", date: "2024-01-18" },
]

const topRegions = [
  { region: "East Africa", score: 95, co2Reduction: "1.2M tons" },
  { region: "Mediterranean", score: 92, co2Reduction: "980K tons" },
  { region: "Arabian Gulf", score: 88, co2Reduction: "850K tons" },
  { region: "West Africa", score: 85, co2Reduction: "720K tons" },
  { region: "Red Sea", score: 82, co2Reduction: "650K tons" },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>("dashboard")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isAuth = localStorage.getItem("adminAuth")
    if (!isAuth) {
      router.push("/admin/login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/admin/login")
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50/30">
      {/* Header */}
      <header className="bg-[#9ca896]/95 backdrop-blur-sm border-b border-emerald-200/50 sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-white" />
            <span className="text-xl font-light text-white">Algae</span>
          </div>

          <nav className="flex items-center gap-6">
            <button
              onClick={() => setActiveTab("clients")}
              className={`px-4 py-2 rounded transition-all ${
                activeTab === "clients" ? "text-white font-medium" : "text-white/70 hover:text-white"
              }`}
            >
              Clients
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-4 py-2 rounded transition-all ${
                activeTab === "dashboard" ? "text-white font-medium" : "text-white/70 hover:text-white"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab("map")}
              className={`px-4 py-2 rounded transition-all ${
                activeTab === "map" ? "text-white font-medium" : "text-white/70 hover:text-white"
              }`}
            >
              Map
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Dashboard View */}
        {activeTab === "dashboard" && (
          <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Users className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Submissions</p>
                    <p className="text-2xl font-semibold text-gray-800">{mockSubmissions.length}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Active Regions</p>
                    <p className="text-2xl font-semibold text-gray-800">15</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <MapIcon className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">CO2 Reduced</p>
                    <p className="text-2xl font-semibold text-gray-800">5.4M tons</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Top Regions */}
            <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100">
              <h2 className="text-lg font-medium text-gray-800 mb-4">Global Plot: Top 15 Regions for Installation</h2>
              <p className="text-sm text-gray-600 mb-6">
                Best regions to install algae farms based on climate, water quality, and market access
              </p>

              <div className="space-y-3">
                {topRegions.map((region, index) => (
                  <div
                    key={region.region}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 transition-colors"
                  >
                    <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full text-sm font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{region.region}</p>
                      <p className="text-sm text-gray-600">Score: {region.score}/100</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-emerald-700">{region.co2Reduction}</p>
                      <p className="text-xs text-gray-500">CO2 reduction potential</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Solutions Table */}
            <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100">
              <h2 className="text-lg font-medium text-gray-800 mb-4">Assessment Dashboard with Solutions</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50/50">
                  <h3 className="font-medium text-gray-800 mb-2">Environmental Impact</h3>
                  <p className="text-sm text-gray-600">
                    Current algae farms show 45% reduction in CO2 emissions compared to traditional protein sources
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-blue-200 bg-blue-50/50">
                  <h3 className="font-medium text-gray-800 mb-2">Market Integration</h3>
                  <p className="text-sm text-gray-600">
                    Blockchain verification system enables transparent tracking of environmental benefits
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-teal-200 bg-teal-50/50">
                  <h3 className="font-medium text-gray-800 mb-2">Farmer Incentives</h3>
                  <p className="text-sm text-gray-600">
                    Carbon credit rewards system provides direct financial benefit to early adopters
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Clients View */}
        {activeTab === "clients" && (
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
            <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100">
              <h2 className="text-xl font-medium text-gray-800 mb-6">Client Information</h2>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date Submitted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSubmissions.map((submission) => (
                    <TableRow key={submission.id} className="hover:bg-emerald-50/50">
                      <TableCell className="font-medium">{submission.name}</TableCell>
                      <TableCell>{submission.email}</TableCell>
                      <TableCell>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            submission.type === "Investor" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                          }`}
                        >
                          {submission.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-600">{submission.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        )}

        {/* Map View */}
        {activeTab === "map" && (
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Map Card */}
              <Card className="lg:col-span-2 p-6 bg-white/80 backdrop-blur border-emerald-100">
                <h2 className="text-lg font-medium text-gray-800 mb-4">Global Farm Distribution</h2>
                <div
                  className="w-full h-[500px] rounded-lg bg-cover bg-center relative overflow-hidden"
                  style={{
                    backgroundImage:
                      "url(/placeholder.svg?height=500&width=800&query=world+map+with+green+markers+showing+algae+farm+locations)",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10" />
                </div>
              </Card>

              {/* Info Box */}
              <Card className="p-6 bg-white/80 backdrop-blur border-emerald-100">
                <h2 className="text-lg font-medium text-gray-800 mb-4">Regional Statistics</h2>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p className="text-sm text-gray-600 mb-1">Total Farms</p>
                    <p className="text-2xl font-semibold text-gray-800">127</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <p className="text-sm text-gray-600 mb-1">Active Investors</p>
                    <p className="text-2xl font-semibold text-gray-800">43</p>
                  </div>
                  <div className="p-4 rounded-lg bg-teal-50 border border-teal-200">
                    <p className="text-sm text-gray-600 mb-1">Coverage Area</p>
                    <p className="text-2xl font-semibold text-gray-800">2,400 km²</p>
                  </div>
                  <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                    <p className="text-sm text-gray-600 mb-1">Annual Yield</p>
                    <p className="text-2xl font-semibold text-gray-800">15,000 tons</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
