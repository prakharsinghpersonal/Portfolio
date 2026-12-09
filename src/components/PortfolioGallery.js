import React, { useRef, useState } from 'react';
import '../styles/PortfolioGallery.css';

const assetPath = `${process.env.PUBLIC_URL || ''}/assets/portfolio`;

const photos = [
  {
    id: 'signet',
    file: 'api-world.webp',
    title: 'Signet takes second place',
    detail: 'API World · Doctavian challenge',
    alt: 'Four people on the API World stage with the second-place Signet certificate',
    width: 1440,
    height: 1080,
  },
  {
    id: 'showcase',
    file: 'zoox-showcase.webp',
    title: 'Presenting NetOps Copilot',
    detail: 'Zoox · Summer 2026',
    alt: 'Prakhar beside his NetOps Copilot poster and laptop at the Zoox intern showcase',
    width: 1170,
    height: 1560,
  },
  {
    id: 'portrait',
    file: 'zoox-portrait.webp',
    title: 'With the Zoox robotaxi',
    detail: 'Las Vegas',
    alt: 'Prakhar standing beside a mint-green Zoox robotaxi at night',
    width: 1236,
    height: 1560,
  },
  {
    id: 'vegas',
    file: 'zoox-las-vegas.webp',
    title: 'A Zoox spotted on the Strip',
    detail: 'Las Vegas',
    alt: 'A Zoox robotaxi on the street outside Planet Hollywood in Las Vegas',
    width: 995,
    height: 1440,
  },
];

export default function PortfolioGallery() {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = photos[activeIndex];

  function openPhoto(index, event) {
    triggerRef.current = event.currentTarget;
    setActiveIndex(index);
    dialogRef.current.showModal();
  }

  function changePhoto(direction) {
    setActiveIndex((index) => (index + direction + photos.length) % photos.length);
  }

  function handleGalleryKeys(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      changePhoto(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      changePhoto(1);
    }
  }

  return (
    <div className="pf-gallery">
      <div className="pf-gallery__grid">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className={`pf-gallery__tile pf-gallery__tile--${photo.id}`}
            aria-label={`Enlarge photo — ${photo.title}`}
            aria-haspopup="dialog"
            onClick={(event) => openPhoto(index, event)}
          >
            <img
              src={`${assetPath}/${photo.file}`}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
            />
            <span className="pf-gallery__caption">
              <span>{photo.detail}</span>
              <strong>{photo.title}</strong>
            </span>
            <span className="pf-gallery__expand" aria-hidden="true">+</span>
          </button>
        ))}
      </div>

      <dialog
        className="pf-gallery__dialog"
        aria-label="Photo gallery"
        ref={dialogRef}
        onKeyDown={handleGalleryKeys}
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="pf-gallery__viewer">
          <button
            type="button"
            className="pf-gallery__control pf-gallery__close"
            aria-label="Close gallery"
            onClick={() => dialogRef.current.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
          <figure className="pf-gallery__figure">
            <img
              className="pf-gallery__viewer-image"
              src={`${assetPath}/${activePhoto.file}`}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="pf-gallery__viewer-caption" aria-live="polite">
              <strong>{activePhoto.title}</strong>
              <span>{activePhoto.detail}</span>
            </figcaption>
          </figure>
          <div className="pf-gallery__controls">
            <button
              type="button"
              className="pf-gallery__control"
              aria-label="Previous photo"
              onClick={() => changePhoto(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <span>{activeIndex + 1} / {photos.length}</span>
            <button
              type="button"
              className="pf-gallery__control"
              aria-label="Next photo"
              onClick={() => changePhoto(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
