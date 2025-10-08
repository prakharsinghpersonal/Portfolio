// src/components/ProjectsSection.js

import React from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title about-title">About Me</h2>
        <div className="about-content">
          <p>Applied Data Intelligence Master's student at San Jose State University with a deep passion for building autonomous AI systems. I'm driven by the potential to transform complex, unstructured data into decisive action, creating truly intelligent and automated workflows. With proven success in developing enterprise-grade MLOps pipelines and a diverse portfolio spanning multi-agent systems, NLP, and computer vision, I bring expertise in Large Language Models (LLMs), scalable cloud infrastructure, and end-to-end data engineering. My goal is to be at the forefront of solving high-impact challenges through cutting-edge intelligent automation and robust data architecture.</p>
        </div>
      </div>
    </section>
  );
};

const ResearchSection = () => {
  return (
    <section id="research" className="research-section">
      <div className="container">
        <h2 className="section-title research-title">Research Projects</h2>
        <div className="projects-grid">
          {projects.research.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              theme="research"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const AiMlSection = () => {
  return (
    <section id="ai-ml" className="ai-ml-section">
      <div className="container">
        <h2 className="section-title ai-title">Machine Learning Projects</h2>
        <div className="projects-grid">
          {projects.aiMl.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              theme="ai-ml"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const MiscSection = () => {
  return (
    <section id="misc" className="misc-section">
      <div className="container">
        <h2 className="section-title misc-title">Miscellaneous Projects</h2>
        <div className="projects-grid">
          {projects.misc.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              theme="misc"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { AboutSection, ResearchSection, AiMlSection, MiscSection };