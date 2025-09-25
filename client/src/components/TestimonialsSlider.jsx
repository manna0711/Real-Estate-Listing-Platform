import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import person1 from '../assets/images/person_1-min.jpg';
import person2 from '../assets/images/person_2-min.jpg';
import person3 from '../assets/images/person_3-min.jpg';
import person4 from '../assets/images/person_4-min.jpg';
const testimonials = [
  {
    quote: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?',
    name: 'James Smith',
    role: 'Designer, Co-founder',
    image: person1,
    stars: 5,
  },
  {
    quote: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?',
    name: 'Mike Houston',
    role: 'Designer, Co-founder',
    image: person2,
    stars: 5,
  },
  {
    quote: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?',
    name: 'Cameron Webster',
    role: 'Designer, Co-founder',
    image: person3,
    stars: 5,
  },
  {
    quote: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?',
    name: 'Dave Smith',
    role: 'Designer, Co-founder',
    image: person4,
    stars: 5,
  },
];

const TestimonialsSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      {
        breakpoint: 992,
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

  return (
    <section className="section sec-testimonials">
      <div className="container">
        <div className="row mb-5 align-items-center">
          <div className="col-md-6">
            <h2 className="font-weight-bold heading text-primary mb-4 mb-md-0">
              Customer Says
            </h2>
          </div>
        </div>
        <div className="testimonial-slider-wrap">
          <Slider {...settings} className="testimonial-slider">
            {testimonials.map((t, idx) => (
              <div key={idx} className="item">
                <div className="testimonial text-start">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="img-fluid rounded-circle w-25 mb-4"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="rate mb-2">
                    {[...Array(t.stars)].map((_, i) => (
                      <span key={i} className="icon-star text-warning"></span>
                    ))}
                  </div>
                  <h3 className="h5 text-primary mb-4">{t.name}</h3>
                  <blockquote className="mb-2">
                    <p>{t.quote}</p>
                  </blockquote>
                  <p className="text-black-50">{t.role}</p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;
