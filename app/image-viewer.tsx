'use client';

import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import './image-viewer.css';

export type ViewerImage = { alt: string; src: string };

export default function ImageViewer({ image, onClose, onPrevious, onNext }: {
  image: ViewerImage | null;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  const [mobileControlsVisible, setMobileControlsVisible] = useState(false);
  const navigate = (callback: () => void) => {
    setMobileControlsVisible(false);
    callback();
  };
  return (
    <Dialog open={image !== null} onOpenChange={(open) => {
      if (!open) {
        setMobileControlsVisible(false);
        onClose();
      }
    }}>
      <DialogContent
        className="image-dialog"
        data-mobile-controls-visible={mobileControlsVisible}
        centered={false}
        showCloseButton={false}
        onKeyDown={(event) => {
          if (!image || event.altKey || event.ctrlKey || event.metaKey) return;
          const callback = event.key === 'ArrowLeft' ? onPrevious : event.key === 'ArrowRight' ? onNext : undefined;
          if (callback) {
            event.preventDefault();
            event.stopPropagation();
            navigate(callback);
          }
        }}
      >
        <DialogTitle className="sr-only">Image preview</DialogTitle>
        {image && (onPrevious || onNext) ? (
          <button
            className="image-dialog-image"
            type="button"
            aria-label="Show image navigation"
            onClick={() => setMobileControlsVisible(true)}
          >
            <img alt={image.alt} src={image.src} />
          </button>
        ) : image && <img alt={image.alt} src={image.src} />}
        {image && onPrevious && (
          <button className="image-dialog-nav image-dialog-previous" type="button" aria-label="Previous image" onClick={() => navigate(onPrevious)}>
            <ChevronLeft aria-hidden="true" />
          </button>
        )}
        {image && onNext && (
          <button className="image-dialog-nav image-dialog-next" type="button" aria-label="Next image" onClick={() => navigate(onNext)}>
            <ChevronRight aria-hidden="true" />
          </button>
        )}
        <DialogClose render={<button className="image-dialog-close" type="button" aria-label="Close image">×</button>} />
      </DialogContent>
    </Dialog>
  );
}
