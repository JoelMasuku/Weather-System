import { useState } from 'react';
import Location from './location';
import WeatherReport from './WeatherReport';
import './location.css';
import LocationList from './locationList';

function LandingPage() {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <div className="landing-page">
      {/* Main Landing Page Content */}
      <div className="landing-hero row">
        <div className="landing-content col-12">
          <h1 className="landing-title">Weather Tracker</h1>
          <p className="landing-subtitle">Track weather across multiple locations</p>
          
          {/* Plus Button to Add Location and Weather Report Button */}
          <div className="button-group">
            <button 
              className="landing-add-btn"
              onClick={openModal}
              title="Add new location"
            >
              <i className="bi bi-plus-circle-fill"></i>
            </button>
            <WeatherReport />
          </div>
        </div>
        <div className='col-12 mt-4'>
            <LocationList />
        </div>
      </div>
      

      {/* Blur Overlay and Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-backdrop" onClick={closeModal}></div>
          <div className="modal-content">
            <button 
              className="modal-close-btn"
              onClick={closeModal}
              title="Close"
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <Location />
            
          </div>
          
        </div>
      )}
    </div>
  );
}

export default LandingPage;
