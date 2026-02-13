import os
import requests
from django.conf import settings
from .models import WeatherSnapshot, Location


def _get_openweather_api_key():
    api_key = getattr(settings, 'OPENWEATHER_API_KEY', None) or os.environ.get('OPENWEATHER_API_KEY')
    if not api_key or api_key == 'your_api_key_here':
        raise RuntimeError(
            'OPENWEATHER_API_KEY is not set. Set OPENWEATHER_API_KEY in Django settings or as an environment variable.'
        )
    return api_key


def fetch_weather_data(lat, lon):
    """
    Call OpenWeather onecall API (timemachine) for given coordinates.
    Returns the JSON response with timezone, timezone_offset, and data array.
    """
    import time
    api_key = _get_openweather_api_key()
    dt = int(time.time())  # current unix timestamp
    url = "https://api.openweathermap.org/data/3.0/onecall/timemachine"
    params = {
        "lat": lat,
        "lon": lon,
        "dt": dt,
        "appid": api_key
    }
    response = requests.get(url, params=params, timeout=10)
    response.raise_for_status()
    return response.json()


def fetch_day_summary(lat, lon, date):
    """
    Call OpenWeather `onecall/day_summary` for a given `lat`, `lon`, and `date` (YYYY-MM-DD).
    Returns the JSON response from OpenWeather as a Python dict.
    Raises RuntimeError with helpful message if API key is missing.
    """
    api_key = _get_openweather_api_key()
    url = "https://api.openweathermap.org/data/3.0/onecall/day_summary"
    params = {
        "lat": lat,
        "lon": lon,
        "date": date,
        "appid": api_key,
    }

    resp = requests.get(url, params=params, timeout=10)
    resp.raise_for_status()
    return resp.json()




def save_weather_snapshot(location: Location):
    data = fetch_weather_data(location.latitude, location.longitude)
    current = data.get("current", {})

    snapshot = WeatherSnapshot.objects.create(
        location=location,
        temperature=current.get("temp"),
        pressure=current.get("pressure"),
        humidity=current.get("humidity"),
        clouds=current.get("clouds")
    )
    return snapshot
