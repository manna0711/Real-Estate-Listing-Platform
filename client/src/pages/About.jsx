
import React from 'react';

import heroBg2 from '../assets/images/hero_bg_2.jpg';
import heroBg3 from '../assets/images/hero_bg_3.jpg';
import img1 from '../assets/images/img_1.jpg';
import img2 from '../assets/images/img_2.jpg';
import img3 from '../assets/images/img_3.jpg';
import TestimonialsSlider from '../components/TestimonialsSlider';
import Counter from '../components/Counter';


const About = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="hero page-inner overlay" style={{ backgroundImage: `url(${heroBg3})` }}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-9 text-center mt-5">
              <h1 className="heading" data-aos="fade-up">About</h1>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="section">
        <div className="container">
          <div className="row text-left mb-5">
            <div className="col-12">
              <h2 className="font-weight-bold heading text-primary mb-4">About Us</h2>
            </div>
            <div className="col-lg-6">
              <p className="text-black-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam enim pariatur similique debitis vel nisi qui reprehenderit totam? Quod maiores.
              </p>
              <p className="text-black-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni saepe, explicabo nihil. Est, autem error cumque ipsum repellendus veniam sed blanditiis unde ullam maxime veritatis perferendis cupiditate, at non esse!
              </p>
              <p className="text-black-50">
                Enim, nisi labore exercitationem facere cupiditate nobis quod autem veritatis quis minima expedita. Cumque odio illo iusto reiciendis, labore impedit omnis, nihil aut atque, facilis necessitatibus asperiores porro qui nam.
              </p>
            </div>
            <div className="col-lg-6">
              <p className="text-black-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni saepe, explicabo nihil. Est, autem error cumque ipsum repellendus veniam sed blanditiis unde ullam maxime veritatis perferendis cupiditate, at non esse!
              </p>
              <p className="text-black-50">
                Enim, nisi labore exercitationem facere cupiditate nobis quod autem veritatis quis minima expedita. Cumque odio illo iusto reiciendis, labore impedit omnis, nihil aut atque, facilis necessitatibus asperiores porro qui nam.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section 1 */}
      <div className="section pt-0">
        <div className="container">
          <div className="row justify-content-between mb-5">
            <div className="col-lg-7 mb-5 mb-lg-0 order-lg-2">
              <div className="img-about dots">
                <img src={heroBg3} alt="About" className="img-fluid" />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="d-flex feature-h">
                <span className="wrap-icon me-3">
                  <span className="icon-home2"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Quality properties</h3>
                  <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                </div>
              </div>
              <div className="d-flex feature-h">
                <span className="wrap-icon me-3">
                  <span className="icon-person"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Top rated agents</h3>
                  <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                </div>
              </div>
              <div className="d-flex feature-h">
                <span className="wrap-icon me-3">
                  <span className="icon-security"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Easy and safe</h3>
                  <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section 2 */}
      <div className="section pt-0">
        <div className="container">
          <div className="row justify-content-between mb-5">
            <div className="col-lg-7 mb-5 mb-lg-0">
              <div className="img-about dots">
                <img src={heroBg2} alt="About" className="img-fluid" />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="d-flex feature-h">
                <span className="wrap-icon me-3">
                  <span className="icon-home2"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Quality properties</h3>
                  <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                </div>
              </div>
              <div className="d-flex feature-h">
                <span className="wrap-icon me-3">
                  <span className="icon-person"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Top rated agents</h3>
                  <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                </div>
              </div>
              <div className="d-flex feature-h">
                <span className="wrap-icon me-3">
                  <span className="icon-security"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Easy and safe</h3>
                  <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-4" data-aos="fade-up" data-aos-delay="0">
              <img src={img1} alt="Gallery 1" className="img-fluid" />
            </div>
            <div className="col-md-4 mt-lg-5" data-aos="fade-up" data-aos-delay="100">
              <img src={img3} alt="Gallery 2" className="img-fluid" />
            </div>
            <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
              <img src={img2} alt="Gallery 3" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>

      {/* Counter Section (Home content, About design) */}
      <div className="section">
        <div className="container">
          <div className="row section-counter mt-5">
            <div className="col-6 col-sm-6 col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number"><span className="countup text-primary"><Counter end={250} duration={2000} />+</span></span>
                <span className="caption text-black-50">Properties Sold</span>
              </div>
            </div>
            <div className="col-6 col-sm-6 col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number"><span className="countup text-primary"><Counter end={120} duration={2000} />+</span></span>
                <span className="caption text-black-50">Agents</span>
              </div>
            </div>
            <div className="col-6 col-sm-6 col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="500">
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number"><span className="countup text-primary"><Counter end={350} duration={2000} />+</span></span>
                <span className="caption text-black-50">Happy Clients</span>
              </div>
            </div>
            <div className="col-6 col-sm-6 col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="600">
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number"><span className="countup text-primary"><Counter end={50} duration={2000} />+</span></span>
                <span className="caption text-black-50">Awards</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team/Testimonials Section */}
      <div className="section sec-testimonials bg-light">
        <TestimonialsSlider />
      </div>
    </>
  );
}

export default About