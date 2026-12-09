'use client';

import { useState } from 'react';
import ImageViewer, { type ViewerImage } from '../image-viewer';

export default function ImageGrid({ images }: { images: ViewerImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : images[selectedIndex] ?? null;
  const navigate = (direction: number) => {
    setSelectedIndex((index) => index === null ? null : (index + direction + images.length) % images.length);
  };
  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button key={image.src} type="button" aria-label={`View ${image.alt}`} onClick={() => setSelectedIndex(index)}>
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <ImageViewer
        image={selected}
        onClose={() => setSelectedIndex(null)}
        onPrevious={images.length > 1 ? () => navigate(-1) : undefined}
        onNext={images.length > 1 ? () => navigate(1) : undefined}
      />
    </>
  );
}
