import { useState, useEffect } from 'react';
import axios from 'axios';
import './locationList.css';


function LocationList() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('http://127.0.0.1:8000/api/Display-location/');
      setLocations(response.data);
    } catch (err) {
      setError('Failed to fetch locations. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(locations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLocations = locations.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxButtons = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);

    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }

    if (startPage > 1) {
      buttons.push(
        <button
          key="first"
          className="btn btn-sm btn-outline-primary"
          onClick={() => goToPage(1)}
        >
          First
        </button>
      );
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          className={`btn btn-sm ${currentPage === i ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => goToPage(i)}
        >
          {i}
        </button>
      );
    }

    if (endPage < totalPages) {
      buttons.push(
        <button
          key="last"
          className="btn btn-sm btn-outline-primary"
          onClick={() => goToPage(totalPages)}
        >
          Last
        </button>
      );
    }

    return buttons;
  };

  if (loading) {
    return (
      <div className="location-list-container">
        <div className="loading-spinner">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading locations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="location-list-container">
      <div className="location-list-header">
        <h1 className="location-list-title">
          <i className="bi bi-geo-alt-fill me-2"></i>
          Locations
        </h1>
        <p className="location-list-subtitle">
          {locations.length} location{locations.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError('')}
            aria-label="Close"
          ></button>
        </div>
      )}

      {locations.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-inbox"></i>
          <h3>No locations found</h3>
          <p>Add a location to get started</p>
        </div>
      ) : (
        <>
          <div className="location-grid">
            {currentLocations.map((location) => (
              <div key={location.id} className="col-md-8">
                <div className="location-card">
                  <div className="card-body">
                    <h5 className="card-title">
                    <span className="location-label">City:</span>
                      <i className="bi bi-pin-fill me-2"></i>
                      {location.name}
                    </h5>
                    <p className="card-text mt-4">
                      <span className="location-label">Country:</span>
                      <span className="location-value">{location.country}</span>
                    </p>
                  </div>
                  <div className="card-footer mt-3">
                    <small className="text-muted">
                      <button className='click btn btn-secondary'>click</button>
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination-container">
              <nav aria-label="Page navigation">
                <ul className="pagination justify-content-center flex-wrap gap-2">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <i className="bi bi-chevron-left"></i> Previous
                    </button>
                  </li>

                  {renderPaginationButtons()}

                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next <i className="bi bi-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
              <div className="pagination-info">
                Page {currentPage} of {totalPages}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default LocationList;
