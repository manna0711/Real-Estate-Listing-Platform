import { useQuery } from '@tanstack/react-query';
import axios from '../api/axios';
import React from 'react';
import heroBg1 from '../assets/images/hero_bg_1.jpg';
import PropertySlider from '../components/PropertySlider';
import PropertyCard from '../components/PropertyCard';

const fetchProperties = async () => {
    const { data } = await axios.get('/properties?status=available&approvalStatus=approved');
    return data;
};


const Properties = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['availableProperties'],
        queryFn: fetchProperties,
    });
    return (
        <>
            <div className="hero page-inner overlay" style={{ backgroundImage: `url(${heroBg1})` }}>
                <div className="container">
                    <div className="row justify-content-center align-items-center">
                        <div className="col-lg-9 text-center mt-5">
                            <h1 className="heading" data-aos="fade-up">Properties</h1>
                        </div>
                    </div>
                </div>
            </div>
            {/* Featured Properties Section (slider) */}
            <section className="section">
                <div className="container">
                    <div className="row mb-5 align-items-center">
                        <div className="col-lg-6 text-center mx-auto">
                            <h2 className="font-weight-bold text-primary heading">
                                Featured Properties
                            </h2>
                        </div>
                    </div>
                    <PropertySlider />
                </div>
            </section>
            <div className="section section-properties">
                <div className="container">
                    <div className="row">
                        {isLoading ? (
                            <div className="col-12 text-center">Loading properties...</div>
                        ) : error ? (
                            <div className="col-12 text-center text-danger">Failed to load properties.</div>
                        ) : data && data.length === 0 ? (
                            <div className="col-12 text-center">No properties available.</div>
                        ) : (
                            data && data.map((property, idx) => (
                                <div className="col-xs-12 col-sm-6 col-md-6 col-lg-4 mb-4" key={property._id || idx}>
                                    <PropertyCard
                                        image={property.images && property.images.length > 0 ? `http://localhost:3005/${property.images[0]}` : img1}
                                        price={`₹${property.price}`}
                                        title={property.title}
                                        location={property.location}
                                        // Pass other props as needed
                                    />
                                </div>
                            ))
                        )}
                    </div>
                    {/* Pagination placeholder */}
                    <div className="row align-items-center py-5">
                        <div className="col-lg-3">Pagination (1 of 10)</div>
                        <div className="col-lg-6 text-center">
                            <div className="custom-pagination">
                                <a href="#">1</a>
                                <a href="#" className="active">2</a>
                                <a href="#">3</a>
                                <a href="#">4</a>
                                <a href="#">5</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Properties