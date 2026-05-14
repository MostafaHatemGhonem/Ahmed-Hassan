import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FaStar, FaBriefcase, FaExclamationTriangle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const fetchConsultants = async () => {
  const response = await fetch('/api/consultants');
  if (!response.ok) {
    throw new Error('An error occurred while fetching consultants data. Please try again later.');
  }
  return response.json();
};

function ConsultantsList() {
  const { data: consultants, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['consultants'],
    queryFn: fetchConsultants,
  });

  return (
    <>
      <header>
        <h1 className="title">Elite Legal Consultants</h1>
        <p className="subtitle">Choose the right lawyer for your legal consultation and connect directly</p>
      </header>

      {/* Loading State using Skeletons */}
      {isLoading && (
        <div className="loading-wrapper">
          <div className="spinner"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading consultants...</p>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="error-container">
          <FaExclamationTriangle className="error-icon" />
          <h2 className="error-title">Oops, an error occurred!</h2>
          <p className="error-text">{error.message}</p>
          <button onClick={() => refetch()} className="btn-retry">
            Try Again
          </button>
        </div>
      )}

      {/* Success State - Consultants Grid */}
      {consultants && !isLoading && !isError && (
        <div className="consultants-grid">
          {consultants.map((consultant) => (
            <div key={consultant.id} className="consultant-card">
              
              <div className="card-header">
                <div className="avatar-container">
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(consultant.name)}&background=random&color=fff`} alt={consultant.name} className="avatar" />
                  <span className="status-badge"></span>
                </div>
                <div className="info-header">
                  <h3>{consultant.name}</h3>
                  <div className="specialization">{consultant.specialization}</div>
                </div>
              </div>

              <div className="stats-row">
                <div className="stat-item">
                  <span className="stat-value"><FaBriefcase /> {consultant.experience_years} Years</span>
                  <span>Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value rating"><FaStar /> {consultant.rating}</span>
                  <span>Rating</span>
                </div>
              </div>

              <p className="bio">{consultant.bio || 'Certified lawyer with extensive experience in providing legal consultations and court pleadings.'}</p>

              <div className="card-footer">
                <div className="price">
                  {consultant.pricePerHour || 150} <span>EGP / hour</span>
                </div>
                <Link to={`/consultant/${consultant.id}`} className="btn-book" style={{ textDecoration: 'none', textAlign: 'center', display: 'inline-block' }}>
                  Book Consultation
                </Link>
              </div>

            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default ConsultantsList;
