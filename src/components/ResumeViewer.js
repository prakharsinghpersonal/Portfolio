// src/components/ResumeViewer.js
import React from 'react';
import { Link } from 'react-router-dom';
import './ResumeViewer.css';

const ResumeViewer = () => {
  return (
    <div className="resume-page">
      <header className="resume-header">
        <Link to="/" className="back-button">
          <span className="back-icon">←</span> Back to Portfolio
        </Link>
        <h1>My Resume</h1>
      </header>
      
      <div className="resume-viewer">
        <div className="resume-content">
          <iframe 
            src="/assets/PrakharSingh_MachineLearning.pdf" 
            title="AI/ML Resume"
            className="resume-frame"
          />
        </div>
        
        <div className="resume-actions">
          <a 
            href="/assets/PrakharSingh_MachineLearning.pdf" 
            download
            className="download-button"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResumeViewer;