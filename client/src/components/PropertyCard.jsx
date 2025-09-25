import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from 'notistack';
import axios from '../api/axios';


const statusStyles = {
  available: { background: '#e0f7fa', color: '#008080', border: '1px solid #008080' },
  sold: { background: '#ffebee', color: '#d32f2f', border: '1px solid #d32f2f' },
  rented: { background: '#fffde7', color: '#fbc02d', border: '1px solid #fbc02d' },
  pending: { background: '#e3f2fd', color: '#1976d2', border: '1px solid #1976d2' },
};

const PropertyCard = ({ image, price, title, location, id, status = 'available' }) => {
  const { isAuthenticated } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const handleBookNow = async () => {
    if (!isAuthenticated) {
      enqueueSnackbar('Please login first to book this property.', { style: { background: '#FFD600', color: '#000' } });
      navigate('/login');
      return;
    }
    if (!id) {
      enqueueSnackbar('Property ID is missing. Cannot book this property.', { variant: 'error' });
      console.error('Booking error: propertyId is undefined');
      return;
    }
    try {
      // Debug: log request data
      console.log('Booking request:', { propertyId: id, type: 'buy' });
      const response = await axios.post('/buyer/request', { propertyId: id, type: 'buy' });
      enqueueSnackbar('Booking request sent successfully!', { variant: 'success' });
    } catch (err) {
      // Debug: log error details
      console.error('Booking error:', err);
      enqueueSnackbar(err.response?.data?.message || err.message || 'Failed to send booking request.', { variant: 'error' });
    }
  };
  const isSold = status === 'sold';
  return (
    <div className="property-item">
      <a href="#" className="img" style={{ display: 'block', width: '100%', height: 320, background: '#f8f9fa', borderRadius: 8, overflow: 'hidden' }}>
        <img
          src={image}
          alt="Property"
          className="img-fluid"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </a>
      <div className="property-content">
        <div className="d-flex align-items-center mb-2" style={{ gap: 8 }}>
          <div className="price"><span>{price}</span></div>
          <span
            style={{
              ...statusStyles[status] || statusStyles['available'],
              borderRadius: 12,
              padding: '2px 12px',
              fontWeight: 600,
              fontSize: 13,
              marginLeft: 8,
              textTransform: 'capitalize',
              display: 'inline-block',
              letterSpacing: 0.5,
            }}
          >
            {isSold ? 'Sold' : status}
          </span>
        </div>
        <div>
          <span className="d-block mb-2 text-black-50">{title}</span>
          <span className="city d-block mb-3">{location}</span>
          <div className="d-flex gap-2 mt-2">
            <Link to={`/property/${id}`} className="btn btn-primary py-2 px-3">See details</Link>
            <button
              type="button"
              className="btn btn-success py-2 px-3"
              onClick={handleBookNow}
              disabled={isSold}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard