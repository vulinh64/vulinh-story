'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './image-viewer.css';

export type ViewerImage = { alt: string; src: string };

// A native modal <dialog>: the browser handles the focus trap, Escape and the
// backdrop, so no dialog library is needed.
export default function ImageViewer({ image, onClose, onPrevious, onNext }: {
  image: ViewerImage | null;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mobileControlsVisible, setMobileControlsVisible] = useState(false);
  const isOpen = image !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const navigate = (callback: () => void) => {
    setMobileControlsVisible(false);
    callback();
  };

  return (
    // The handlers close on a backdrop click and add arrow keys; the dialog
    // itself is focusable and Escape is handled by the browser.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      aria-label="Image preview"
      className="image-dialog"
      data-mobile-controls-visible={mobileControlsVisible}
      onClose={() => {
        setMobileControlsVisible(false);
        onClose();
      }}
      // A click on the backdrop targets the dialog itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (!image || event.altKey || event.ctrlKey || event.metaKey) return;
        const callback = event.key === 'ArrowLeft' ? onPrevious : event.key === 'ArrowRight' ? onNext : undefined;
        if (callback) {
          event.preventDefault();
          navigate(callback);
        }
      }}
    >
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
      <button
        className="image-dialog-close"
        type="button"
        aria-label="Close image"
        onClick={() => dialogRef.current?.close()}
      >
        ×
      </button>
    </dialog>
  );
}
