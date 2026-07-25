import os
import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
API_KEY = os.getenv("WEATHER_API_KEY")
BASE_URL = "http://api.weatherapi.com/v1"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Weather API Backend is running!"}

# 1. City Autocomplete Search
@app.get("/api/search")
def search_cities(q: str = Query(..., min_length=2)):
    if not API_KEY:
        raise HTTPException(status_code=500, detail="API key missing")
    
    url = f"{BASE_URL}/search.json"
    response = requests.get(url, params={"key": API_KEY, "q": q})
    
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail="Failed to fetch city suggestions")
        
    return response.json()

# 2. Weather Forecast & Current Data
@app.get("/api/weather")
def get_weather(city: str):
    if not API_KEY:
        raise HTTPException(status_code=500, detail="API key missing")
    
    url = f"{BASE_URL}/forecast.json"
    params = {
        "key": API_KEY,
        "q": city,
        "days": 7,
        "aqi": "no",
        "alerts": "yes"
    }
    
    response = requests.get(url, params=params)
    
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail="City not found or API error")
        
    data = response.json()
    
    # Check for severe weather condition simple warning flag
    condition = data["current"]["condition"]["text"].lower()
    severe_keywords = ["rain", "snow", "storm", "thunder", "blizzard", "ice"]
    has_alert = any(keyword in condition for keyword in severe_keywords)
    
    data["severe_alert"] = has_alert
    return data