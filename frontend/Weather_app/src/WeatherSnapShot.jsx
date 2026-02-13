import { useState, useEffect } from 'react';
import axios from 'axios';
import WeatherDashBoard from './WeatherDashBoard';
import './location.css';

const OPENWEATHER_API_KEY = 'b6a7216d13a9ac60c2861f011aaaf9e1';
const OPENWEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather?';

function WeatherSnapShot() {
  const [locations, setLocations] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [info, setInfo] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/location/');
        const data = Array.isArray(res.data) ? res.data : res.data.results || [];
        setLocations(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load locations');
      }
    };
    fetchLocations();
  }, []);

  const handleFetchWeather = async () => {
    setError('');
    setInfo('');
    setWeatherData(null);

    if (!selectedLocationId) {
      setError('Please select a location');
      return;
    }

    setLoading(true);
    try {
      const location = locations.find((l) => String(l.id) === String(selectedLocationId));
      if (!location) {
        setError('Location not found');
        setLoading(false);
        return;
      }

      setSelectedLocation(location);

      // Call OpenWeatherMap API directly
      const res = await axios.get(OPENWEATHER_API_URL, {
        params: {
          lat: location.latitude,
          lon: location.longitude,
          exclude: 'minutely',
          appid: OPENWEATHER_API_KEY
        }
      });

      if (res.status === 200) {
        setWeatherData(res.data);
        setInfo(`Weather data for ${location.name}, ${location.country}`);
      } else {
        setError('Failed to fetch weather data');
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) setError(JSON.stringify(err.response.data));
      else setError(err.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="location-container">
      <div className="location-wrapper">
        <div className="location-card">
          <h2 className="location-title">Weather Data (OneCall API)</h2>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button type="button" className="btn-close" onClick={() => setError('')} aria-label="Close"></button>
            </div>
          )}

          {info && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              {info}
              <button type="button" className="btn-close" onClick={() => setInfo('')} aria-label="Close"></button>
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="location-select" className="form-label">Select Location</label>
            <select
              id="location-select"
              className="form-select"
              value={selectedLocationId}
              onChange={(e) => setSelectedLocationId(e.target.value)}
            >
              <option value="">-- Choose a location --</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}{loc.country ? `, ${loc.country}` : ''} ({loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)})
                </option>
              ))}
            </select>
          </div>

          <button className="btn btn-primary btn-lg w-100" onClick={handleFetchWeather} disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden></span>
                Fetching Weather...
              </>
            ) : (
              'Get Weather Data'
            )}
          </button>

          {/* Display Weather Dashboard */}
          {weatherData && selectedLocation && (
            <WeatherDashBoard 
              weatherData={weatherData} 
              locationInfo={`${selectedLocation.name}, ${selectedLocation.country}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default WeatherSnapShot;
