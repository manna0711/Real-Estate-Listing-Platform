
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from 'notistack';
import Counter from '../components/Counter';
import Hero from '../components/Hero';
import PropertySlider from '../components/PropertySlider';
import TestimonialsSlider from '../components/TestimonialsSlider';
import FindHomeSection from '../components/FindHomeSection';
import AgentsSection from '../components/AgentsSection';

const Home = () => {
    const { isAuthenticated } = useAuth();
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();

    const handleApplyAgent = (e) => {
        if (!isAuthenticated) {
            e.preventDefault();
            enqueueSnackbar('Please login first to become an agent.', { style: { background: '#FFD600', color: '#000' } });
            navigate('/login');
        } else {
            e.preventDefault();
            navigate('/buyer/dashboard');
        }
    };

    return (
        <>
            <Hero />
            <section className="section">
                <div className="container">
                    <div className="row mb-5 align-items-center">
                        <div className="col-lg-6">
                            <h2 className="font-weight-bold text-primary heading">
                                Popular Properties
                            </h2>
                        </div>
                        <div className="col-lg-6 text-lg-end">
                            <p>
                                <Link to="/properties" className="btn btn-primary text-white py-3 px-4">View all properties</Link>
                            </p>
                        </div>
                    </div>
                    <PropertySlider />
                </div>
            </section>
            {/* Features Section */}
            <section className="features-1">
                <div className="container">
                    <div className="row">
                        {/* Feature boxes go here */}
                        <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
                            <div className="box-feature">
                                <span className="flaticon-house"></span>
                                <h3 className="mb-3">Our Properties</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                                <p><button className="learn-more btn btn-link p-0" type="button">Learn More</button></p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="500">
                            <div className="box-feature">
                                <span className="flaticon-building"></span>
                                <h3 className="mb-3">Property for Sale</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                                <p><button className="learn-more btn btn-link p-0" type="button">Learn More</button></p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
                            <div className="box-feature">
                                <span className="flaticon-house-3"></span>
                                <h3 className="mb-3">Real Estate Agent</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                                <p><button className="learn-more btn btn-link p-0" type="button">Learn More</button></p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="600">
                            <div className="box-feature">
                                <span className="flaticon-house-1"></span>
                                <h3 className="mb-3">House for Sale</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates, accusamus.</p>
                                <p><button className="learn-more btn btn-link p-0" type="button">Learn More</button></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Testimonials Section */}
            <TestimonialsSlider />

            {/* FindHomeSection and Animated Counters Section (moved below testimonials) */}
            <FindHomeSection />
            {/* Counter Section (About design, Home content) */}
            <div className="section bg-light">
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
            {/* CTA Section: Be a part of our growing real estate agents */}
            <div className="section">
                <div className="row justify-content-center footer-cta" data-aos="fade-up">
                    <div className="col-lg-7 mx-auto text-center">
                        <h2 className="mb-4">Be a part of our growing real state agents</h2>
                        <p>
                            <Link
                                to="/apply-agent"
                                className="btn btn-primary text-white py-3 px-4"
                                onClick={handleApplyAgent}
                            >
                                Apply for Real Estate agent
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
            {/* Agents Section */}
            <AgentsSection />
        </>
    );
}

export default Home