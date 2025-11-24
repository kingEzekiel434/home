import react from 'react';
import "./Project.css";


import React from "react";
import "./Project.css"; // Optional: your CSS file

function Project() {
  return (
    <section className="project-section" id="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-container">
        {/* Project 1 */}
        <div className="project-card">
          <img
            src="https://via.placeholder.com/300"
            alt="Project 1"
            className="project-image"
          />
          <h3 className="project-title">Project One</h3>
          <p className="project-description">
            A brief description of Project One. This project involves building a
            responsive web application using React.
          </p>
          <a href="#" className="project-link">
            View Project
          </a>
        </div>

        {/* You can add more projects like this */}
        <div className="project-card">
          <img
            src="https://via.placeholder.com/300"
            alt="Project 2"
            className="project-image"
          />
          <h3 className="project-title">Project Two</h3>
          <p className="project-description">
            Description of Project Two. Built with modern web technologies.
          </p>
          <a href="#" className="project-link">
            View Project
          </a>
        </div>
      </div>
    </section>
  );
}

export default Project;
