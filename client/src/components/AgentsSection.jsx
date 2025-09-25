
import React from "react";
import person1 from "../assets/images/person_1-min.jpg";
import person2 from "../assets/images/person_2-min.jpg";
import person3 from "../assets/images/person_3-min.jpg";
import { useAgents } from "../api/agents";

const staticImages = [person1, person2, person3];

function getRandomImage() {
  return staticImages[Math.floor(Math.random() * staticImages.length)];
}

const AgentsSection = () => {
  const { data: agents, isLoading, error } = useAgents();

  return (
    <div className="section section-5 bg-light">
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-6 mb-5">
            <h2 className="font-weight-bold heading text-primary mb-4">Our Agents</h2>
            <p className="text-black-50">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam enim pariatur similique debitis vel nisi qui reprehenderit totam? Quod maiores.
            </p>
          </div>
        </div>
        <div className="row">
          {isLoading ? (
            <div className="col-12 text-center">Loading agents...</div>
          ) : error ? (
            <div className="col-12 text-danger">Failed to load agents.</div>
          ) : agents && agents.length > 0 ? (
            agents.map((agent, idx) => (
              <div className="col-sm-6 col-md-6 col-lg-4 mb-5 mb-lg-0" key={idx}>
                <div className="h-100 person">
                  <img
                    src={agent.profileImage && typeof agent.profileImage === 'string' && agent.profileImage.trim() !== '' && !agent.profileImage.toLowerCase().includes('undefined') && !agent.profileImage.toLowerCase().includes('null')
                      ? (agent.profileImage.startsWith('http')
                        ? agent.profileImage
                        : `http://localhost:3005/${agent.profileImage}`)
                      : getRandomImage()}
                    alt="Agent"
                    className="img-fluid"
                  />
                  <div className="person-contents">
                    <h2 className="mb-0"><a href="#">{agent.name}</a></h2>
                    <span className="meta d-block mb-3">{agent.role}</span>
                    <p>{agent.email}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">No agents found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentsSection;
