

import React, { useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import PropertyCard from './PropertyCard';

import { useQuery } from '@tanstack/react-query';
import axios from '../api/axios';

const fetchProperties = async () => {
  const { data } = await axios.get('/properties?status=available&approvalStatus=approved');
  return data;
};


const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const PropertySlider = () => {
  const sliderRef = useRef();
  const { data, isLoading, error } = useQuery({
    queryKey: ['availableProperties'],
    queryFn: fetchProperties,
  });
  const settings = {
    ...sliderSettings,
    arrows: false,
    appendDots: dots => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <button type="button" className="property-slider-nav-btn" onClick={() => sliderRef.current.slickPrev()}>Prev</button>
        <ul style={{ display: 'flex', alignItems: 'center', margin: 0, padding: 0, listStyle: 'none' }}>{dots}</ul>
        <button type="button" className="property-slider-nav-btn" onClick={() => sliderRef.current.slickNext()}>Next</button>
      </div>
    )
  };
  return (
    <div className="property-slider-wrap">
      {isLoading ? (
        <div className="text-center py-5">Loading properties...</div>
      ) : error ? (
        <div className="text-center py-5 text-danger">Failed to load properties.</div>
      ) : data && data.length === 0 ? (
        <div className="text-center py-5">No properties available.</div>
      ) : (
        <Slider
          ref={sliderRef}
          {...settings}
          className="property-slider"
        >
          {data.map((property, idx) => (
            <div key={property._id || idx} className="property-slider-card-gap">
              <PropertyCard
                image={property.images && property.images.length > 0 ? `http://localhost:3005/${property.images[0]}` : img1}
                price={`₹${property.price}`}
                title={property.title}
                location={property.location}
                id={property._id}
                status={property.status}
              />
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
}

export default PropertySlider