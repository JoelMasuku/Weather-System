import './location.css';

function WeatherDashBoard({ weatherData, locationInfo }) {
  if (!weatherData) {
    return null;
  }

  // Handle the 2.5/weather API format - data is at root level
  const temp = weatherData.main?.temp;
  const feels_like = weatherData.main?.feels_like;
  const humidity = weatherData.main?.humidity;
  const pressure = weatherData.main?.pressure;
  const weather = weatherData.weather?.[0];
  const wind = weatherData.wind;
  const coord = weatherData.coord;

  return (
    <div className="weather-dashboard">
      <div className="card mt-3">
        <div className="card-body">
          <h5 className="card-title">
            <i className="bi bi-cloud-sun me-2"></i>
            Weather Dashboard - {locationInfo}
          </h5>
          <hr />
          
          {/* Location Information - Key Fields Only */}
          <div className="row mb-3">
            <div className="col-md-4 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Temperature</strong></p>
                <p className="mb-0"><span className="text-warning fw-bold" style={{ fontSize: '1.3rem' }}>{temp ? temp.toFixed(2) : 'N/A'}°C</span></p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Pressure</strong></p>
                <p className="mb-0"><span className="text-info fw-bold">{pressure ? pressure : 'N/A'} hPa</span></p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Humidity</strong></p>
                <p className="mb-0"><span className="text-info fw-bold">{humidity ? humidity : 'N/A'}%</span></p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Location</strong></p>
                <p className="mb-0"><span className="fw-bold">{weatherData.name ? weatherData.name : 'N/A'}</span></p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Coordinates</strong></p>
                <p className="mb-0"><span className="fw-bold">{coord ? `${coord.lat.toFixed(4)}, ${coord.lon.toFixed(4)}` : 'N/A'}</span></p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Timezone</strong></p>
                <p className="mb-0"><span className="fw-bold">Africa/Johannesburg (SAST)</span></p>
              </div>
            </div>
          </div>

          <hr />

          {/* Current Weather Data */}
          <div className="row">
            {/* Temperature Section */}
            <div className="col-md-6 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Temperature</strong></p>
                <p className="mb-1">
                  <span className="text-warning fw-bold" style={{ fontSize: '1.5rem' }}>
                    {temp ? temp.toFixed(2) : 'N/A'}°C
                  </span>
                </p>
                <p className="mb-0 text-muted">
                  Feels like: {feels_like ? feels_like.toFixed(2) : 'N/A'}°C
                </p>
              </div>
            </div>

            {/* Weather Condition */}
            <div className="col-md-6 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Condition</strong></p>
                {weather && (
                  <>
                    <p className="mb-1">
                      <span className="fw-bold text-capitalize">
                        {weather.main}
                      </span>
                    </p>
                    <p className="mb-0 text-muted text-capitalize">
                      {weather.description}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Wind Information */}
            <div className="col-md-6 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Wind</strong></p>
                <p className="mb-1">Speed: <span className="text-success fw-bold">{wind?.speed ? wind.speed : 'N/A'} m/s</span></p>
                <p className="mb-0">Direction: <span className="text-success fw-bold">{wind?.deg ? wind.deg : 'N/A'}°</span></p>
              </div>
            </div>

            {/* Humidity & Pressure */}
            <div className="col-md-6 mb-3">
              <div className="card bg-light p-3 rounded">
                <p className="mb-2"><strong>Humidity & Pressure</strong></p>
                <p className="mb-1">Humidity: <span className="text-info fw-bold">{humidity ? humidity : 'N/A'}%</span></p>
                <p className="mb-0">Pressure: <span className="text-info fw-bold">{pressure ? pressure : 'N/A'} hPa</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherDashBoard;
