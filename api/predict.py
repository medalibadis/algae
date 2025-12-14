from http.server import BaseHTTPRequestHandler
import pandas as pd
import numpy as np
import joblib
import json
from datetime import datetime
import os

# Feature names expected by the model
FEATURE_COLS = [
    'latitude', 'longitude', 'sea_surface_temp_c', 'surface_par', 
    'day_length_hours', 'distance_from_coast_km', 'euphotic_zone_depth_m', 
    'sampling_depth_m', 'satellite_chlorophyll', 'satellite_sst', 
    'sin_doy', 'cos_doy', 'sin_month', 'cos_month', 
    'temp_par_interaction', 'abs_latitude'
]

# Load model once at module level
model = None

def load_model():
    global model
    if model is None:
        try:
            # In Vercel, the model file should be in the root directory
            model_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'best_algae_model.pkl')
            model = joblib.load(model_path)
        except Exception as e:
            raise Exception(f"Failed to load model: {str(e)}")
    return model

def calculate_derived_features(input_data):
    """
    Calculate derived features from raw input data.
    """
    df = pd.DataFrame([input_data])
    
    # Ensure all required raw fields are present
    required_raw = ['latitude', 'longitude', 'sea_surface_temp_c', 'surface_par',
                    'day_length_hours', 'distance_from_coast_km', 'euphotic_zone_depth_m',
                    'sampling_depth_m', 'satellite_chlorophyll', 'satellite_sst']
    
    for col in required_raw:
        if col not in df.columns:
            df[col] = 0.0
            
    # Calculate temporal features
    now = datetime.now()
    day_of_year = now.timetuple().tm_yday
    month = now.month
    
    df['sin_doy'] = np.sin(2 * np.pi * day_of_year / 365)
    df['cos_doy'] = np.cos(2 * np.pi * day_of_year / 365)
    df['sin_month'] = np.sin(2 * np.pi * month / 12)
    df['cos_month'] = np.cos(2 * np.pi * month / 12)
    
    # Interaction features
    df['temp_par_interaction'] = df['sea_surface_temp_c'] * df['surface_par']
    df['abs_latitude'] = np.abs(df['latitude'])
    
    return df[FEATURE_COLS]

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            # Read request body
            content_length = int(self.headers['Content-Length'])
            body = self.rfile.read(content_length)
            input_data = json.loads(body.decode('utf-8'))
            
            # Load model
            model = load_model()
            
            # Prepare input with defaults
            processed_input = {
                'latitude': input_data.get('latitude', 16.0),
                'longitude': input_data.get('longitude', 73.33),
                'sea_surface_temp_c': input_data.get('sea_surface_temp_c', 28.0),
                'surface_par': input_data.get('surface_par', 45.0),
                'day_length_hours': input_data.get('day_length_hours', 12.0),
                'distance_from_coast_km': input_data.get('distance_from_coast_km', 15.0),
                'euphotic_zone_depth_m': input_data.get('euphotic_zone_depth_m', 50.0),
                'sampling_depth_m': input_data.get('sampling_depth_m', 5.0),
                'satellite_chlorophyll': input_data.get('satellite_chlorophyll', 1.8),
                'satellite_sst': input_data.get('satellite_sst', 27.5)
            }
            
            # Prepare features
            features_df = calculate_derived_features(processed_input)
            
            # Make prediction
            prediction = float(model.predict(features_df)[0])
            
            # Return result
            result = {
                "success": True,
                "prediction": prediction,
                "unit": "mg_c_m2_day",
                "input_data": processed_input
            }
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(result).encode())
            
        except Exception as e:
            error_result = {
                "success": False,
                "error": str(e)
            }
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(error_result).encode())
