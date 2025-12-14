
import pandas as pd
import numpy as np
import joblib
import sys
import json
from datetime import datetime

# Load the model
try:
    model = joblib.load('best_algae_model.pkl')
except Exception as e:
    print(json.dumps({"error": f"Failed to load model: {str(e)}"}))
    sys.exit(1)

# Feature names expected by the model (based on notebook analysis)
FEATURE_COLS = [
    'latitude', 'longitude', 'sea_surface_temp_c', 'surface_par', 
    'day_length_hours', 'distance_from_coast_km', 'euphotic_zone_depth_m', 
    'sampling_depth_m', 'satellite_chlorophyll', 'satellite_sst', 
    'sin_doy', 'cos_doy', 'sin_month', 'cos_month', 
    'temp_par_interaction', 'abs_latitude'
]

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
            # Use default values or error if critical
            df[col] = 0.0 # Placeholder, ideally throw error or smart default
            
    # Calculate temporal features
    # Assuming 'date' is passed or we presume 'today' if missing
    # For prediction we might need date relative features (doy, month)
    # If date not provided, use current date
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

def predict(data_json):
    try:
        input_data = json.loads(data_json)
        
        # Prepare features
        features_df = calculate_derived_features(input_data)
        
        # Make prediction
        prediction = model.predict(features_df)[0]
        
        # Return result
        result = {
            "prediction": prediction,
            "unit": "mg_c_m2_day",
            "features_used": features_df.to_dict(orient='records')[0]
        }
        print(json.dumps(result))
        
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        predict(sys.argv[1])
    else:
        # Test mode or read from stdin
        print(json.dumps({"error": "No input data provided"}))
