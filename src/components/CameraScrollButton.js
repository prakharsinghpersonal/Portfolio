import React from 'react';
import './TrophyButton.css';

const CameraScrollButton = ({ targetProjectId = 'medical-ai-models' }) => {
  const handleClick = () => {
    // Find the project card root by data-project-id
    const card = document.querySelector(`[data-project-id="${targetProjectId}"]`);
    if (!card) {
      // If not rendered yet, try scrolling to the AI/ML section instead
      const aiSection = document.getElementById('ai-ml');
      if (aiSection) aiSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Scroll the card into view
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Find the gallery toggle button inside the card and click it to expand and scroll to gallery
    const galleryBtn = card.querySelector('.project-link.gallery');
    if (galleryBtn) {
      // If the gallery is collapsed, clicking will expand and ProjectCard will scroll to gallery.
      galleryBtn.click();
      return;
    }

    // Fallback: try to open the first gallery image (if present)
    const firstGalleryImg = card.querySelector('.gallery-image');
    if (firstGalleryImg) {
      firstGalleryImg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <button
      aria-label="Open project gallery"
      title="Open project gallery"
      className="camera-scroll-btn"
      onClick={handleClick}
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '24px',
        zIndex: 9999,
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg,#3d5afe,#304ffe)',
        color: '#fff',
        border: 'none',
        boxShadow: '0 8px 30px rgba(48,79,254,0.25)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px'
      }}
    >
      {/* Unicode camera icon fallback */}
      <span style={{ fontSize: '20px', lineHeight: 1 }}>📷</span>
    </button>
  );
};

export default CameraScrollButton;
