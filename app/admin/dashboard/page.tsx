"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import dynamic from "next/dynamic"
import {
  LayoutDashboard,
  Users,
  MapPin,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Leaf,
  TrendingUp,
  Globe,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
      <div className="text-center">
        <Globe className="w-12 h-12 text-emerald-600 mx-auto mb-2 animate-pulse" />
        <p className="text-sm text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
})

type TabType = "dashboard" | "clients" | "map" | "settings"

const mockSubmissions = [
  { id: 1, name: "John Investor", email: "john@email.com", type: "Investor", date: "2024-01-15", region: "East Africa" },
  { id: 2, name: "Sarah Farm", email: "sarah@farm.com", type: "Farmer", date: "2024-01-16", region: "Mediterranean" },
  { id: 3, name: "Mike Green", email: "mike@invest.com", type: "Investor", date: "2024-01-17", region: "Arabian Gulf" },
  { id: 4, name: "Lisa Ocean", email: "lisa@algae.com", type: "Farmer", date: "2024-01-18", region: "Red Sea" },
]

const topRegions = [
  { region: "East Africa", score: 95, co2Reduction: "1.2M tons", lat: -1.286389, lng: 36.817223 },
  { region: "Mediterranean", score: 92, co2Reduction: "980K tons", lat: 35.5138, lng: 18.0480 },
  { region: "Arabian Gulf", score: 88, co2Reduction: "850K tons", lat: 26.0667, lng: 50.5577 },
  { region: "West Africa", score: 85, co2Reduction: "720K tons", lat: 7.9465, lng: -1.0232 },
  { region: "Red Sea", score: 82, co2Reduction: "650K tons", lat: 20.0, lng: 38.0 },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)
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

  const menuItems = [
    { id: "dashboard" as TabType, label: "Dashboard", icon: LayoutDashboard },
    { id: "clients" as TabType, label: "Clients", icon: Users },
    { id: "map" as TabType, label: "Global Map", icon: MapPin },
    { id: "settings" as TabType, label: "Settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside
        className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-emerald-600" />
              <span className="text-xl font-semibold text-gray-800">AlgaeBz</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? "bg-emerald-50 text-emerald-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={activeTab === item.id ? 2.5 : 2} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-20"}`}>
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {menuItems.find((item) => item.id === activeTab)?.label}
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">Admin User</p>
              <p className="text-xs text-gray-500">admin@algaebz.com</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-semibold">
              A
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === "dashboard" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Submissions</p>
                      <p className="text-3xl font-bold text-gray-800">{mockSubmissions.length}</p>
                      <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> +12% this month
                      </p>
                    </div>
                    <div className="p-3 bg-emerald-100 rounded-full">
                      <Users className="w-6 h-6 text-emerald-600" strokeWidth={2} />
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Active Regions</p>
                      <p className="text-3xl font-bold text-gray-800">15</p>
                      <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> +3 new
                      </p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full">
                      <MapPin className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">CO2 Reduced</p>
                      <p className="text-3xl font-bold text-gray-800">5.4M</p>
                      <p className="text-xs text-teal-600 mt-1">tons this year</p>
                    </div>
                    <div className="p-3 bg-teal-100 rounded-full">
                      <BarChart3 className="w-6 h-6 text-teal-600" strokeWidth={2} />
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Global Farms</p>
                      <p className="text-3xl font-bold text-gray-800">127</p>
                      <p className="text-xs text-purple-600 mt-1">across 15 regions</p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-full">
                      <Globe className="w-6 h-6 text-purple-600" strokeWidth={2} />
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6 bg-white border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Regions for Algae Farming</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Best regions based on climate, water quality, and market access
                </p>

                <div className="space-y-3">
                  {topRegions.map((region, index) => (
                    <div
                      key={region.region}
                      className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-full text-sm font-bold shadow-md">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{region.region}</p>
                        <p className="text-sm text-gray-600">Suitability Score: {region.score}/100</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-emerald-700">{region.co2Reduction}</p>
                        <p className="text-xs text-gray-500">CO2 reduction potential</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-white" strokeWidth={2} />
                    </div>
                    Environmental Impact
                  </h3>
                  <p className="text-sm text-gray-700">
                    45% reduction in CO2 emissions compared to traditional protein sources
                  </p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Globe className="w-4 h-4 text-white" strokeWidth={2} />
                    </div>
                    Market Integration
                  </h3>
                  <p className="text-sm text-gray-700">
                    Blockchain verification enables transparent tracking of environmental benefits
                  </p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" strokeWidth={2} />
                    </div>
                    Farmer Incentives
                  </h3>
                  <p className="text-sm text-gray-700">
                    Carbon credit rewards provide direct financial benefit to early adopters
                  </p>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "clients" && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-6 bg-white border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Client Information</h2>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead>Date Submitted</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockSubmissions.map((submission) => (
                      <TableRow key={submission.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{submission.name}</TableCell>
                        <TableCell>{submission.email}</TableCell>
                        <TableCell>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              submission.type === "Investor"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {submission.type}
                          </span>
                        </TableCell>
                        <TableCell className="text-gray-600">{submission.region}</TableCell>
                        <TableCell className="text-gray-600">{submission.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          )}

          {activeTab === "map" && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-6 bg-white border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Global Farm Distribution</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Interactive map showing algae farm locations and their environmental impact
                </p>
                <MapComponent farms={topRegions} />
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <Card className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
                  <p className="text-sm text-gray-600 mb-1">Total Farms</p>
                  <p className="text-3xl font-bold text-gray-800">127</p>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <p className="text-sm text-gray-600 mb-1">Active Investors</p>
                  <p className="text-3xl font-bold text-gray-800">43</p>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
                  <p className="text-sm text-gray-600 mb-1">Coverage Area</p>
                  <p className="text-3xl font-bold text-gray-800">2,400 km²</p>
                </Card>
                <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                  <p className="text-sm text-gray-600 mb-1">Annual Yield</p>
                  <p className="text-3xl font-bold text-gray-800">15,000 tons</p>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-6 bg-white border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Settings</h2>
                <p className="text-gray-600">Settings panel coming soon...</p>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
