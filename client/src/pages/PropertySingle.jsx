
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';
import heroBg3 from '../assets/images/hero_bg_3.jpg';
import img1 from '../assets/images/img_1.jpg';
import img2 from '../assets/images/img_2.jpg';
import img3 from '../assets/images/img_3.jpg';
import person2 from '../assets/images/person_2-min.jpg';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from '../api/axios';

const fetchProperty = async (id) => {
  const { data } = await axios.get(`/properties/${id}`);
  return data;
};

const PropertySingle = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id),
    enabled: !!id,
  });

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
      console.log('Booking request:', { propertyId: id, type: 'buy' });
      const response = await axios.post('/buyer/request', { propertyId: id, type: 'buy' });
      enqueueSnackbar('Booking request sent successfully!', { variant: 'success' });
    } catch (err) {
      console.error('Booking error:', err);
      enqueueSnackbar(err.response?.data?.message || err.message || 'Failed to send booking request.', { variant: 'error' });
    }
  };

  // Fallbacks for missing data
  const title = data?.title || '5232 California AVE. 21BC';
  const location = data?.location || 'California, United States';
  const description = data?.description || 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ratione laborum quo quos omnis sed magnam id, ducimus saepe, debitis error earum, iste dicta odio est sint dolorem magni animi tenetur.';
  const description2 = data?.description2 || 'Perferendis eligendi reprehenderit, assumenda molestias nisi eius iste reiciendis porro tenetur in, repudiandae amet libero. Doloremque, reprehenderit cupiditate error laudantium qui, esse quam debitis, eum cumque perferendis, illum harum expedita.';
  const images = data?.images && data.images.length > 0 ? data.images : [img1, img2, img3];
  const agent = data?.listedBy || { name: 'Alicia Huston', role: 'Real Estate', profilePic: person2, bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione laborum quo quos omnis sed magnam id ducimus saepe' };

  if (isLoading) return <div className="text-center py-5">Loading property...</div>;
  if (error) return <div className="text-center py-5 text-danger">Failed to load property.</div>;

  return (
    <>
  <div className="hero page-inner overlay" style={{ backgroundImage: `url(${heroBg3})`, height: '100vh', minHeight: '600px' }}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-9 text-center mt-5">
              <h1 className="heading" data-aos="fade-up">{title}</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-7">
              <div className="img-property-slide-wrap">
                <Slider
                  dots={true}
                  infinite={true}
                  speed={500}
                  slidesToShow={1}
                  slidesToScroll={1}
                  autoplay={images.length > 1}
                  autoplaySpeed={3000}
                  className="img-property-slide"
                >
                  {images.map((img, idx) => (
                    <div key={idx}>
                      <img
                        src={typeof img === 'string' && img.startsWith('http') ? img : `http://localhost:3005/${img}`}
                        alt={`Property ${idx + 1}`}
                        className="img-fluid"
                        style={{ width: '100%', maxHeight: 400, objectFit: 'cover', borderRadius: 8 }}
                      />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
            <div className="col-lg-4">
              <h2 className="heading text-primary">{title}</h2>
              <p className="meta">{location}</p>
              <p className="text-black-50">{description}</p>
              <p className="text-black-50">{description2}</p>
              <button type="button" className="btn btn-success py-2 px-3 mb-4" onClick={handleBookNow}>Book Now</button>
              <div className="d-block agent-box p-5">
                <div className="img mb-4">
                  <img src={agent.profilePic ? (agent.profilePic.startsWith('http') ? agent.profilePic : `http://localhost:3005/${agent.profilePic}`) : person2} alt="Agent" className="img-fluid" />
                </div>
                <div className="text">
                  <h3 className="mb-0">{agent.name}</h3>
                  <div className="meta mb-3">{agent.role}</div>
                  <p>{agent.bio}</p>
                  <ul className="list-unstyled social dark-hover d-flex">
                    <li className="me-1"><a href="#"><span className="icon-instagram"></span></a></li>
                    <li className="me-1"><a href="#"><span className="icon-twitter"></span></a></li>
                    <li className="me-1"><a href="#"><span className="icon-facebook"></span></a></li>
                    <li className="me-1"><a href="#"><span className="icon-linkedin"></span></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PropertySingle