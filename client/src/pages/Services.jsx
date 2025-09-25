import React from 'react'
import { Link } from 'react-router-dom';
import heroBg1 from '../assets/images/hero_bg_1.jpg';
import TestimonialsSlider from '../components/TestimonialsSlider';

const Services = () => {
  return (
    <>
  <div className="hero page-inner overlay" style={{ backgroundImage: `url(${heroBg1})` }}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-9 text-center mt-5">
              <h1 className="heading" data-aos="fade-up">Services</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-light">
        <div className="container">
          <div className="row">
            {/* Feature boxes from the template */}
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
              <div className="box-feature mb-4">
                <span className="flaticon-house mb-4 d-block"></span>
                <h3 className="text-black mb-3 font-weight-bold">Our Properties</h3>
                <p className="text-black-50">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                <p><a href="#" className="learn-more">Read more</a></p>
              </div>
            </div>
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
              <div className="box-feature mb-4">
                <span className="flaticon-house-2 mb-4 d-block-3"></span>
                <h3 className="text-black mb-3 font-weight-bold">Top Rated Agent</h3>
                <p className="text-black-50">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                <p><a href="#" className="learn-more">Read more</a></p>
              </div>
            </div>
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="500">
              <div className="box-feature mb-4">
                <span className="flaticon-building mb-4 d-block"></span>
                <h3 className="text-black mb-3 font-weight-bold">Property for Sale</h3>
                <p className="text-black-50">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                <p><a href="#" className="learn-more">Read more</a></p>
              </div>
            </div>
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="600">
              <div className="box-feature mb-4">
                <span className="flaticon-house-3 mb-4 d-block-1"></span>
                <h3 className="text-black mb-3 font-weight-bold">House for Sale</h3>
                <p className="text-black-50">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                <p><a href="#" className="learn-more">Read more</a></p>
              </div>
            </div>
          </div>
        </div>

      </div>
      {/* Testimonials Section */}
      <TestimonialsSlider />
    </>
  );
}

export default Services