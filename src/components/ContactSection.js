// src/components/ContactSection.js
import React from 'react';
import { Link } from 'react-router-dom';
import { contactInfo } from '../data/projects';

const ContactSection = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Connect With Me</h2>
        <div className="contact-links">
          <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item linkedin">
            <div className="icon-container">
              <img src="/assets/images/icons/linkedin.png" alt="LinkedIn" className="contact-icon" />
            </div>
            <span>LinkedIn</span>
          </a>
          <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="contact-item github">
            <div className="icon-container">
              <img src="/assets/images/icons/github.png" alt="GitHub" className="contact-icon" />
            </div>
            <span>GitHub</span>
          </a>
          <Link to="/resume" className="contact-item resume">
            <div className="icon-container">
              <img src="/assets/images/icons/resume.png" alt="Resume" className="contact-icon" />
            </div>
            <span>Resume</span>
          </Link>
          <a href={`mailto:${contactInfo.email.personal}`} className="contact-item email">
            <div className="icon-container">
              <img src="/assets/images/icons/email.png" alt="Email" className="contact-icon" />
            </div>
            <span>Email</span>
          </a>
    <a href={contactInfo.huggingface} target="_blank" rel="noopener noreferrer" className="contact-item huggingface">
      <div className="icon-container">
        <img src="/assets/images/icons/hf-logo.png" alt="Hugging Face" className="contact-icon" />
      </div>
      <span>Hugging Face</span>
    </a>
    <a href={contactInfo.resume} target="_blank" rel="noopener noreferrer" className="contact-item resume">
      <div className="icon-container">
        <img src="/assets/images/icons/resume.png" alt="Resume" className="contact-icon" />
      </div>
      <span>Resume</span>
    </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;