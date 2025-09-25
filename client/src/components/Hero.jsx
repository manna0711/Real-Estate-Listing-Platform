import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import Slider from 'react-slick';
import heroBg1 from '../assets/images/hero_bg_1.jpg';
import heroBg2 from '../assets/images/hero_bg_2.jpg';
import heroBg3 from '../assets/images/hero_bg_3.jpg';

const Hero = () => {
  const heroImages = [heroBg3, heroBg2, heroBg1];
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    fade: true,
  };
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const debounceRef = useRef();
  const listRef = useRef();
  const navigate = useNavigate();

  // Live search handler with debounce and pagination
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setError('');
    setPage(1);
    setHasMore(true);
    setResults([]);
    setLoading(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchResults(value);
    }, 400);
  };

  const fetchResults = async (term) => {
    if (!term.trim()) {
      setResults([]);
      setLoading(false);
      setHasMore(false);
      return;
    }
    setLoading(true);
    try {
      const response = await axios.get('/properties/search', {
        params: {
          location: term,
          title: term,
        }
      });
      const data = response.data;
      setResults(data);
    } catch (err) {
      setError('Failed to fetch properties');
    }
    setLoading(false);
  };

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (!listRef.current || !hasMore || loading) return;
      const { bottom } = listRef.current.getBoundingClientRect();
      if (bottom <= window.innerHeight + 100) {
        setPage(prev => {
          const nextPage = prev + 1;
          fetchResults(searchTerm);
          return nextPage;
        });
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [searchTerm, hasMore, loading]);

  const handlePropertyClick = (id) => {
    navigate(`/property/${id}`);
  };

  return (
    <div className="hero">
      <div className="hero-slide">
        <Slider {...settings}>
          {heroImages.map((img, idx) => (
            <div key={idx}>
              <div
                className="img overlay"
                style={{
                  backgroundImage: `url(${img})`,
                  height: '100vh',
                  width: '100%',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              ></div>
            </div>
          ))}
        </Slider>
      </div>
      <div className="container">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-9 text-center">
            <h1 className="heading" data-aos="fade-up">
              Easiest way to find your dream home
            </h1>
            <form
              className="narrow-w form-search d-flex align-items-stretch mb-3"
              data-aos="fade-up"
              data-aos-delay="200"
              onSubmit={e => e.preventDefault()}
            >
              <input
                type="text"
                className="form-control px-4"
                placeholder="Search by location or title"
                value={searchTerm}
                onChange={handleInputChange}
                style={{ marginRight: '8px' }}
              />
            </form>
            {loading && <div>Loading...</div>}
            {error && <div className="text-danger">{error}</div>}
             {results.length > 0 && (
               <div
                 style={{
                   maxHeight: '140px',
                   minHeight: '60px',
                   overflowY: 'auto',
                   background: '#f5f6fa',
                   borderRadius: '5px',
                   boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                   marginTop: '4px',
                   padding: '4px',
                   zIndex: 10,
                   position: 'absolute',
                   width: '30%',
                   left: '50%',
                   transform: 'translateX(-50%)'
                 }}
               >
                 {results.map((property, idx) => (
                   <div
                     key={property._id}
                     style={{
                       padding: '10px',
                       borderBottom: idx !== results.length - 1 ? '1px solid #eee' : 'none',
                       cursor: 'pointer',
                       background: idx < 4 ? '#f9f9f9' : '#fff'
                     }}
                     onClick={() => handlePropertyClick(property._id)}
                   >
                     <strong>{property.title}</strong> <br />
                     <span style={{ color: '#888' }}>{property.location}</span>
                   </div>
                 ))}
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero