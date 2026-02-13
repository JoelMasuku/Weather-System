import { useState } from 'react';
import WeatherSnapShot from './WeatherSnapShot';
import './location.css';

function WeatherReport() {
  const [showWeatherReport, setShowWeatherReport] = useState(false);

  const openWeatherReport = () => setShowWeatherReport(true);
  const closeWeatherReport = () => setShowWeatherReport(false);

  return (
    <>
      {/* Weather Report Button */}
      <button 
        className="landing-add-btn"
        onClick={openWeatherReport}
        title="Open weather report"
      >
        <i className="bi bi-cloud-sun-fill"></i>
      </button>

      {/* Weather Report Modal */}
      {showWeatherReport && (
        <div className="modal-overlay">
          <div className="modal-backdrop" onClick={closeWeatherReport}></div>
          <div className="modal-content">
            <button 
              className="modal-close-btn"
              onClick={closeWeatherReport}
              title="Close"
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <WeatherSnapShot />
          </div>
        </div>
      )}
    </>
  );
}

export default WeatherReport;
