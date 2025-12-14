import { NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'
import path from 'path'

const execAsync = promisify(exec)

export async function POST(request: Request) {
    try {
        const body = await request.json()

        // Prepare input data for the model
        const inputData = {
            latitude: body.latitude || 16.0,
            longitude: body.longitude || 73.33,
            sea_surface_temp_c: body.sea_surface_temp_c || 28.0,
            surface_par: body.surface_par || 45.0,
            day_length_hours: body.day_length_hours || 12.0,
            distance_from_coast_km: body.distance_from_coast_km || 15.0,
            euphotic_zone_depth_m: body.euphotic_zone_depth_m || 50.0,
            sampling_depth_m: body.sampling_depth_m || 5.0,
            satellite_chlorophyll: body.satellite_chlorophyll || 1.8,
            satellite_sst: body.satellite_sst || 27.5
        }

        // Call Python script
        const scriptPath = path.join(process.cwd(), 'scripts', 'predict_yield.py')
        const command = `python3 ${scriptPath} '${JSON.stringify(inputData)}'`

        const { stdout, stderr } = await execAsync(command)

        if (stderr && !stdout) {
            throw new Error(stderr)
        }

        const result = JSON.parse(stdout)

        return NextResponse.json({
            success: true,
            prediction: result.prediction,
            unit: result.unit,
            input_data: inputData
        })

    } catch (error: any) {
        console.error('Prediction error:', error)
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to generate prediction'
            },
            { status: 500 }
        )
    }
}
