import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FaStar, FaBriefcase, FaArrowLeft, FaExclamationTriangle, FaEnvelope, FaPhone } from 'react-icons/fa';
import './details.css';

const fetchConsultant = async (id) => {
  const response = await fetch(`/api/consultants/${id}`);
  if (!response.ok) {
    throw new Error('An error occurred while fetching consultant data.');
  }
  return response.json();
};

function ConsultantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isBooked, setIsBooked] = useState(false);

  const { data: consultant, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['consultant', id],
    queryFn: () => fetchConsultant(id),
  });

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="btn-back">
        <FaArrowLeft /> Back to List
      </button>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-wrapper">
          <div className="spinner"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading details...</p>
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

      {/* Success State - Consultant Details */}
      {consultant && !isLoading && !isError && (
        <div className="details-card">
          <div className="details-header">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(consultant.name)}&background=random&color=fff&size=150`} 
              alt={consultant.name} 
              className="details-avatar" 
            />
            <div className="details-title-area">
              <h1 className="details-name">{consultant.name}</h1>
              <div className="details-specialization">{consultant.specialization}</div>
              
              <div className="details-stats">
                <span className="stat-pill"><FaBriefcase /> {consultant.experience_years} Years Experience</span>
                <span className="stat-pill rating-pill"><FaStar /> {consultant.rating} Rating</span>
              </div>
            </div>
          </div>

          <div className="details-body">
            <h2>About {consultant.name}</h2>
            <p className="details-bio">{consultant.bio}</p>

            <div className="details-contact">
              <h3>Contact Information</h3>
              <p><FaEnvelope /> {consultant.email}</p>
              <p><FaPhone /> {consultant.phone}</p>
            </div>
          </div>

          <div className="details-footer">
            <div className="price-tag">
              <span className="amount">{consultant.pricePerHour} EGP</span>
              <span className="period">/ hour</span>
            </div>
            <button 
              className="btn-book-large" 
              onClick={() => setIsBooked(true)}
              disabled={isBooked}
              style={{
                backgroundColor: isBooked ? 'var(--success-color)' : 'var(--primary-color)',
                cursor: isBooked ? 'default' : 'pointer',
                transform: isBooked ? 'none' : ''
              }}
            >
              {isBooked ? '✓ Booked Successfully' : 'Schedule a Consultation Now'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConsultantDetails;
