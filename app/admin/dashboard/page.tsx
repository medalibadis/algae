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
  TrendingUp,
  Globe,
  Bell,
  FileText,
  Activity,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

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

type TabType = "dashboard" | "requests" | "clients" | "map" | "yield" | "settings"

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
  const [submissions, setSubmissions] = useState<any[]>([])
  const [newSubmissionsCount, setNewSubmissionsCount] = useState(0)
  const [showNotification, setShowNotification] = useState(false)
  const [satelliteLocations, setSatelliteLocations] = useState<any[]>([])
  const [selectedLocation, setSelectedLocation] = useState<any>(null)
  const [predictionResult, setPredictionResult] = useState<any>(null)
  const [predicting, setPredicting] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isAuth = localStorage.getItem("adminAuth")
    if (!isAuth) {
      router.push("/admin/login")
    }

    // Load submissions from local storage
    const loadSubmissions = () => {
      const storedData = localStorage.getItem('algae_submissions')
      if (storedData) {
        const parsedData = JSON.parse(storedData)
        setSubmissions(parsedData)

        const newCount = parsedData.filter((s: any) => s.isNew).length
        if (newCount > 0 && newCount > newSubmissionsCount) {
          setShowNotification(true)
          setTimeout(() => setShowNotification(false), 5000)
        }
        setNewSubmissionsCount(newCount)
      }
    }

    loadSubmissions()
    // Poll for changes every 2 seconds to simulate real-time updates
    const interval = setInterval(loadSubmissions, 2000)

    return () => clearInterval(interval)
  }, [router, newSubmissionsCount])

  // Load satellite data
  useEffect(() => {
    const loadSatelliteData = async () => {
      try {
        const response = await fetch('/api/mock-satellite-data')
        const data = await response.json()
        if (data.success) {
          setSatelliteLocations(data.locations)
          setSelectedLocation(data.locations[0]) // Select first location by default
        }
      } catch (error) {
        console.error('Failed to load satellite data:', error)
      }
    }

    if (mounted) {
      loadSatelliteData()
    }
  }, [mounted])

  const handlePredictYield = async () => {
    if (!selectedLocation) return

    setPredicting(true)
    setPredictionResult(null)

    try {
      const response = await fetch('/api/predict-yield', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedLocation)
      })

      const data = await response.json()

      if (data.success) {
        setPredictionResult(data)
      } else {
        alert('Prediction failed: ' + (data.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Prediction error:', error)
      alert('Failed to generate prediction')
    } finally {
      setPredicting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/admin/login")
  }

  const markAsRead = (id: string) => {
    const updatedSubmissions = submissions.map(sub =>
      sub.id === id ? { ...sub, isNew: false, status: 'viewed' } : sub
    )
    setSubmissions(updatedSubmissions)
    localStorage.setItem('algae_submissions', JSON.stringify(updatedSubmissions))
    setNewSubmissionsCount(updatedSubmissions.filter(s => s.isNew).length)
  }

  const deleteSubmission = (id: string) => {
    if (confirm("Are you sure you want to delete this request?")) {
      const updatedSubmissions = submissions.filter(sub => sub.id !== id)
      setSubmissions(updatedSubmissions)
      localStorage.setItem('algae_submissions', JSON.stringify(updatedSubmissions))
      setNewSubmissionsCount(updatedSubmissions.filter(s => s.isNew).length)
    }
  }

  if (!mounted) return null

  const menuItems = [
    { id: "dashboard" as TabType, label: "Dashboard", icon: LayoutDashboard },
    { id: "requests" as TabType, label: "Requests", icon: FileText, badge: newSubmissionsCount },
    { id: "clients" as TabType, label: "Clients", icon: Users },
    { id: "map" as TabType, label: "Global Map", icon: MapPin },
    { id: "yield" as TabType, label: "Yield Prediction", icon: Activity },
    { id: "settings" as TabType, label: "Settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-600 text-white px-6 py-4 rounded-lg shadow-xl animate-in fade-in slide-in-from-top-2 flex items-center gap-3">
          <Bell className="w-5 h-5 animate-bounce" />
          <div>
            <p className="font-semibold">New Submission!</p>
            <p className="text-sm text-emerald-100">An investor has joined the platform.</p>
          </div>
          <button onClick={() => setShowNotification(false)} className="ml-2 hover:bg-emerald-700 p-1 rounded">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <aside
        className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${sidebarOpen ? "w-64" : "w-20"
          }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold text-gray-800">AlgaeLoc.</span>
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
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative ${activeTab === item.id
                  ? "bg-emerald-50 text-emerald-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50"
                  }`}
              >
                <Icon className="w-5 h-5" strokeWidth={activeTab === item.id ? 2.5 : 2} />
                {sidebarOpen && <span>{item.label}</span>}
                {sidebarOpen && item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute right-4 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {item.badge}
                  </span>
                )}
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
              <p className="text-xs text-gray-500">admin@algaeloc.com</p>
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
                      <p className="text-3xl font-bold text-gray-800">{submissions.length}</p>
                      <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Live Data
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
                      <p className="text-sm text-gray-600 mb-1">New Requests</p>
                      <p className="text-3xl font-bold text-gray-800">{newSubmissionsCount}</p>
                      <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                        Awaiting review
                      </p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full">
                      <FileText className="w-6 h-6 text-blue-600" strokeWidth={2} />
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
            </div>
          )}

          {activeTab === "requests" && (
            <div className="animate-in fade-in duration-500">
              {/* Header Section */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Incoming Requests</h2>
                  <p className="text-sm text-gray-600 mt-1">Manage investor and farmer applications</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                    <span className="text-sm font-semibold text-emerald-700">{submissions.length} Total</span>
                    {newSubmissionsCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 bg-emerald-500 text-white text-xs rounded-full">
                        {newSubmissionsCount} New
                      </span>
                    )}
                  </div>
                  <Button
                    onClick={() => {
                      const cleared = submissions.map(s => ({ ...s, isNew: false, status: 'viewed' }))
                      setSubmissions(cleared)
                      localStorage.setItem('algae_submissions', JSON.stringify(cleared))
                      setNewSubmissionsCount(0)
                    }}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md"
                    size="sm"
                  >
                    Mark all as read
                  </Button>
                </div>
              </div>

              {submissions.length === 0 ? (
                <Card className="p-12 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Requests Yet</h3>
                    <p className="text-gray-500">New applications will appear here</p>
                  </div>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {[...submissions].reverse().map((submission) => (
                    <Card
                      key={submission.id}
                      className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl ${submission.isNew
                          ? 'bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-2 border-emerald-200'
                          : 'bg-white border border-gray-200 hover:border-emerald-300'
                        }`}
                    >
                      {/* New Badge Ribbon */}
                      {submission.isNew && (
                        <div className="absolute top-0 right-0">
                          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 text-xs font-bold shadow-lg transform rotate-0">
                            NEW
                          </div>
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          {/* Left Section - User Info */}
                          <div className="flex items-start gap-4 flex-1">
                            {/* Avatar */}
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md ${submission.type === 'investor'
                                ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                                : 'bg-gradient-to-br from-amber-500 to-orange-600'
                              }`}>
                              {submission.data.firstname[0]}{submission.data.lastname[0]}
                            </div>

                            {/* User Details */}
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-bold text-gray-900">
                                  {submission.data.firstname} {submission.data.lastname}
                                </h3>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${submission.type === 'investor'
                                    ? 'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 border border-blue-300'
                                    : 'bg-gradient-to-r from-amber-100 to-orange-200 text-amber-700 border border-amber-300'
                                  }`}>
                                  {submission.type.toUpperCase()}
                                </span>
                              </div>

                              {/* Contact Info */}
                              <div className="grid grid-cols-2 gap-4 mt-3">
                                <div className="flex items-center gap-2 text-sm">
                                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <span className="text-gray-600">📧</span>
                                  </div>
                                  <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-gray-900 font-medium">{submission.data.email}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <span className="text-gray-600">📱</span>
                                  </div>
                                  <div>
                                    <p className="text-xs text-gray-500">Phone</p>
                                    <p className="text-gray-900 font-medium">{submission.data.phone || 'N/A'}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Additional Details */}
                              <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                  {submission.type === 'investor' ? (
                                    <>
                                      <div>
                                        <p className="text-xs text-gray-500 mb-1">Location</p>
                                        <p className="text-gray-900 font-medium">{submission.data.location || 'N/A'}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500 mb-1">Season</p>
                                        <p className="text-gray-900 font-medium capitalize">{submission.data.season || 'N/A'}</p>
                                      </div>
                                    </>
                                  ) : (
                                    <>
                                      <div>
                                        <p className="text-xs text-gray-500 mb-1">Farm Location</p>
                                        <p className="text-gray-900 font-medium">{submission.data.farmLocation}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500 mb-1">Farm Size</p>
                                        <p className="text-gray-900 font-medium">{submission.data.farmSize} ha</p>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right Section - Date & Actions */}
                          <div className="flex flex-col items-end gap-3 ml-4">
                            <div className="text-right">
                              <p className="text-xs text-gray-500">Submitted</p>
                              <p className="text-sm font-semibold text-gray-700">
                                {new Date(submission.submittedAt).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-2 w-full">
                              <Button
                                onClick={() => {
                                  alert(`
                                    Details for ${submission.data.firstname} ${submission.data.lastname}
                                    Type: ${submission.type}
                                    Email: ${submission.data.email}
                                    Phone: ${submission.data.phone || 'N/A'}
                                    ${submission.type === 'investor'
                                      ? `Location: ${submission.data.location}\nSeason: ${submission.data.season}`
                                      : `Farm Location: ${submission.data.farmLocation}\nFarm Size: ${submission.data.farmSize}ha\nExperience: ${submission.data.experience}`
                                    }
                                  `)
                                  markAsRead(submission.id)
                                }}
                                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md w-full"
                                size="sm"
                              >
                                View Details
                              </Button>
                              {submission.isNew && (
                                <Button
                                  onClick={() => markAsRead(submission.id)}
                                  variant="outline"
                                  className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 w-full"
                                  size="sm"
                                >
                                  Mark as Read
                                </Button>
                              )}
                              <Button
                                onClick={() => deleteSubmission(submission.id)}
                                variant="outline"
                                className="border-red-300 text-red-600 hover:bg-red-50 w-full"
                                size="sm"
                              >
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "clients" && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-6 bg-white border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Approved Clients</h2>
                <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg">
                  Client management features are coming soon.
                </div>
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

          {activeTab === "yield" && (
            <div className="animate-in fade-in duration-500">
              <Card className="p-6 bg-white border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">AI Yield Prediction</h2>
                    <p className="text-sm text-gray-500">ML-powered algae yield estimation using satellite data</p>
                  </div>
                  <div className="p-3 bg-emerald-100 rounded-full">
                    <Activity className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Location Selection */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-700">Select Location</h3>
                    <div className="space-y-3">
                      {satelliteLocations.map((location, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedLocation(location)}
                          className={`w-full p-4 rounded-lg border-2 text-left transition-all ${selectedLocation?.name === location.name
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-gray-200 hover:border-emerald-300'
                            }`}
                        >
                          <div className="font-medium text-gray-800">{location.name}</div>
                          <div className="text-sm text-gray-500 mt-1">
                            Lat: {location.latitude.toFixed(2)}°, Lon: {location.longitude.toFixed(2)}°
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            SST: {location.sea_surface_temp_c}°C | Chlorophyll: {location.satellite_chlorophyll}
                          </div>
                        </button>
                      ))}
                    </div>

                    {selectedLocation && (
                      <button
                        onClick={handlePredictYield}
                        disabled={predicting}
                        className="w-full mt-4 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        {predicting ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            Processing...
                          </>
                        ) : (
                          <>
                            <Activity className="w-5 h-5" />
                            Generate Prediction
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Prediction Results */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-700">Prediction Results</h3>
                    {predictionResult ? (
                      <div className="space-y-4">
                        <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                          <div className="text-sm text-gray-600 mb-2">Estimated Yield</div>
                          <div className="text-4xl font-bold text-emerald-600">
                            {predictionResult.prediction.toFixed(2)}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">mg C/m²/day</div>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                          <div className="text-sm font-medium text-gray-700">Input Parameters</div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="text-gray-600">Sea Surface Temp:</div>
                            <div className="text-gray-800 font-medium">{predictionResult.input_data.sea_surface_temp_c}°C</div>

                            <div className="text-gray-600">Surface PAR:</div>
                            <div className="text-gray-800 font-medium">{predictionResult.input_data.surface_par}</div>

                            <div className="text-gray-600">Day Length:</div>
                            <div className="text-gray-800 font-medium">{predictionResult.input_data.day_length_hours}h</div>

                            <div className="text-gray-600">Chlorophyll:</div>
                            <div className="text-gray-800 font-medium">{predictionResult.input_data.satellite_chlorophyll}</div>

                            <div className="text-gray-600">Euphotic Depth:</div>
                            <div className="text-gray-800 font-medium">{predictionResult.input_data.euphotic_zone_depth_m}m</div>

                            <div className="text-gray-600">Coast Distance:</div>
                            <div className="text-gray-800 font-medium">{predictionResult.input_data.distance_from_coast_km}km</div>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-2">
                            <BarChart3 className="w-5 h-5 text-blue-600 mt-0.5" />
                            <div className="text-sm text-blue-800">
                              <div className="font-medium mb-1">Model: Gradient Boosting Regressor</div>
                              <div className="text-xs text-blue-600">
                                Trained on 1,628 samples with 16 features. R² Score: 0.92
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center p-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                        <div className="text-center text-gray-400">
                          <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
                          <p>Select a location and click "Generate Prediction"</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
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
