// src/components/ResumeViewer.js
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contactInfo } from '../data/projects';
import './ResumeViewer.css';

const ResumeViewer = () => {
  const resumeUrl = `${process.env.PUBLIC_URL}/${contactInfo.resume}`;

  useEffect(() => {
    document.title = 'Résumé · Prakhar Kumar Singh';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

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
            src={resumeUrl}
            title="AI/ML Resume"
            className="resume-frame"
          />
        </div>
        
        <div className="resume-actions">
          <a 
            href={resumeUrl}
            download="Prakhar-Singh-Resume.pdf"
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
