import React from 'react';
import heroBg3 from '../assets/images/hero_bg_3.jpg';

const FindHomeSection = () => (
  <section className="section section-4 bg-light">
    <div className="container">
      <div className="row justify-content-center text-center mb-5">
        <div className="col-lg-5">
          <h2 className="font-weight-bold heading text-primary mb-4">
            Let's find home that's perfect for you
          </h2>
          <p className="text-black-50">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam enim pariatur similique debitis vel nisi qui reprehenderit.
          </p>
        </div>
      </div>
      <div className="row justify-content-between mb-5">
        <div className="col-lg-7 mb-5 mb-lg-0 order-lg-2">
          <div className="img-about dots">
            <img src={heroBg3} alt="Image" className="img-fluid" />
          </div>
        </div>
        <div className="col-lg-4">
          <div className="d-flex feature-h">
            <span className="wrap-icon me-3">
              <span className="icon-home2"></span>
            </span>
            <div className="feature-text">
              <h3 className="heading">2M Properties</h3>
              <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
            </div>
          </div>
          <div className="d-flex feature-h">
            <span className="wrap-icon me-3">
              <span className="icon-person"></span>
            </span>
            <div className="feature-text">
              <h3 className="heading">Top Rated Agents</h3>
              <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
            </div>
          </div>
          <div className="d-flex feature-h">
            <span className="wrap-icon me-3">
              <span className="icon-security"></span>
            </span>
            <div className="feature-text">
              <h3 className="heading">Legit Properties</h3>
              <p className="text-black-50">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FindHomeSection;
