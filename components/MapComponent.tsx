"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default marker icon issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

interface Farm {
  region: string
  score: number
  co2Reduction: string
  lat: number
  lng: number
}

interface MapComponentProps {
  farms: Farm[]
}

export default function MapComponent({ farms }: MapComponentProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)

  useEffect(() => {
    if (mapContainer.current && !map.current) {
      // Initialize map
      map.current = L.map(mapContainer.current).setView([20, 30], 3)

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map.current)

      // Custom icon for algae farms
      const algaeIcon = L.divIcon({
        className: "custom-div-icon",
        html: `<div style="background-color: #10b981; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      })

      // Add markers for each farm
      farms.forEach((farm) => {
        const marker = L.marker([farm.lat, farm.lng], { icon: algaeIcon }).addTo(map.current!)

        // Add popup with farm information
        marker.bindPopup(`
          <div style="font-family: system-ui, -apple-system, sans-serif; padding: 4px;">
            <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #047857;">${farm.region}</h3>
            <p style="margin: 4px 0; font-size: 14px; color: #374151;"><strong>Suitability Score:</strong> ${farm.score}/100</p>
            <p style="margin: 4px 0; font-size: 14px; color: #374151;"><strong>CO2 Reduction:</strong> ${farm.co2Reduction}</p>
          </div>
        `)
      })
    }

    // Cleanup function
    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [farms])

  return <div ref={mapContainer} className="w-full h-[600px] rounded-lg" style={{ zIndex: 0 }} />
}
