import { useState } from 'react';
import axios from 'axios';
import './location.css';


function Location() {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    longitude: '',
    latitude: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/location/', {
        name: formData.name,
        country: formData.country,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude)
      });

      if (response.status === 201 || response.status === 200) {
        setSuccessMessage('Location added successfully!');
        setFormData({
          name: '',
          country: '',
          longitude: '',
          latitude: ''
        });
      }
    } catch (error) {
      if (error.response) {
        const errorData = error.response.data;
        if (typeof errorData === 'object') {
          const errorText = Object.entries(errorData)
            .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
            .join(' | ');
          setErrorMessage(errorText);
        } else {
          setErrorMessage('Failed to add location');
        }
      } else {
        setErrorMessage(`Network error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="location-container">
      <div className="location-wrapper">
        <div className="location-card">
          <h2 className="location-title">Add New Location</h2>
          
          {successMessage && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              <i className="bi bi-check-circle-fill me-2"></i>
              {successMessage}
              <button
                type="button"
                className="btn-close"
                onClick={() => setSuccessMessage('')}
                aria-label="Close"
              ></button>
            </div>
          )}

          {errorMessage && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {errorMessage}
              <button
                type="button"
                className="btn-close"
                onClick={() => setErrorMessage('')}
                aria-label="Close"
              ></button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="location-form">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Location Name</label>
              <input
                type="text"
                className="form-control form-control-lg"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Bulawayo"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="country" className="form-label">Country</label>
              <input
                type="text"
                className="form-control form-control-lg"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="e.g., Zimbabwe"
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="latitude" className="form-label">Latitude</label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  id="latitude"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  placeholder="e.g., -40.7128"
                  step="any"
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="longitude" className="form-label">Longitude</label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  id="longitude"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  placeholder="e.g., 4.0060"
                  step="any"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Adding Location...
                </>
              ) : (
                <>
                  <i className="bi bi-plus-circle me-2"></i>
                  Add Location
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Location;
