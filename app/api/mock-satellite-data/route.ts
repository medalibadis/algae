import { NextResponse } from 'next/server'

// Mock satellite data simulating Google Earth Engine data
const MOCK_LOCATIONS = [
    {
        name: "Arabian Sea - India",
        latitude: 16.0,
        longitude: 73.33,
        sea_surface_temp_c: 28.5,
        surface_par: 48.2,
        day_length_hours: 12.3,
        distance_from_coast_km: 15.2,
        euphotic_zone_depth_m: 52.1,
        sampling_depth_m: 5.0,
        satellite_chlorophyll: 1.95,
        satellite_sst: 28.1
    },
    {
        name: "Mediterranean - Spain",
        latitude: 39.0,
        longitude: -0.5,
        sea_surface_temp_c: 22.3,
        surface_par: 52.8,
        day_length_hours: 14.2,
        distance_from_coast_km: 8.5,
        euphotic_zone_depth_m: 65.3,
        sampling_depth_m: 10.0,
        satellite_chlorophyll: 0.85,
        satellite_sst: 21.9
    },
    {
        name: "North Sea - Norway",
        latitude: 60.5,
        longitude: 5.3,
        sea_surface_temp_c: 12.1,
        surface_par: 35.6,
        day_length_hours: 16.8,
        distance_from_coast_km: 25.0,
        euphotic_zone_depth_m: 45.2,
        sampling_depth_m: 15.0,
        satellite_chlorophyll: 1.2,
        satellite_sst: 11.8
    },
    {
        name: "Pacific - California",
        latitude: 34.5,
        longitude: -120.5,
        sea_surface_temp_c: 18.7,
        surface_par: 49.3,
        day_length_hours: 13.5,
        distance_from_coast_km: 12.3,
        euphotic_zone_depth_m: 58.9,
        sampling_depth_m: 8.0,
        satellite_chlorophyll: 1.45,
        satellite_sst: 18.2
    }
]

export async function GET() {
    return NextResponse.json({
        success: true,
        locations: MOCK_LOCATIONS,
        timestamp: new Date().toISOString(),
        source: "Simulated Google Earth Engine Data"
    })
}
