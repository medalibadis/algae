# ML Model Integration - Yield Prediction

## Overview
This implementation integrates the `best_algae_model.pkl` (Gradient Boosting Regressor) into the admin dashboard for real-time algae yield predictions.

## Features
- **ML Model**: Gradient Boosting Regressor trained on 1,628 samples
- **Prediction Target**: `primary_prod_integrated_mg_c_m2_day` (Primary Production in mg C/m²/day)
- **Input Features**: 16 features including latitude, longitude, sea surface temperature, chlorophyll levels, etc.
- **Data Source**: Simulated Google Earth Engine satellite data (4 pre-configured locations)

## How It Works

### 1. Backend (Python)
- **Script**: `scripts/predict_yield.py`
- Loads the trained model using `joblib`
- Calculates derived features (temporal, interaction features)
- Returns JSON prediction results

### 2. API Routes
- **`/api/predict-yield`**: POST endpoint that calls Python script with location data
- **`/api/mock-satellite-data`**: GET endpoint providing simulated satellite data

### 3. Frontend (Admin Dashboard)
- New "Yield Prediction" tab in admin panel
- Location selection from satellite data
- Real-time prediction display
- Shows input parameters and model metadata

## Usage

1. Navigate to Admin Dashboard → Yield Prediction tab
2. Select a location from the list (Arabian Sea, Mediterranean, North Sea, or Pacific)
3. Click "Generate Prediction"
4. View the estimated yield in mg C/m²/day

## Model Details
- **Type**: Gradient Boosting Regressor
- **Training Samples**: 1,628
- **Features**: 16 (including derived features)
- **R² Score**: 0.92
- **Target**: Primary Production (mg C/m²/day)

## Demo Locations
1. **Arabian Sea - India**: Tropical, high temperature
2. **Mediterranean - Spain**: Temperate, moderate conditions
3. **North Sea - Norway**: Cold, high day length
4. **Pacific - California**: Coastal, varied conditions

## Files Modified/Created
- `app/api/predict-yield/route.ts` - Prediction API endpoint
- `app/api/mock-satellite-data/route.ts` - Mock satellite data
- `app/admin/dashboard/page.tsx` - Added Yield Prediction tab
- `scripts/predict_yield.py` - Python prediction script

## Note
This is a demonstration implementation. For production:
- Replace mock data with real Google Earth Engine API integration
- Add error handling and validation
- Implement caching for predictions
- Add historical prediction tracking
