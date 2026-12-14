import { useRef } from "react";
import { createPortal } from "react-dom";
import { RiCloseLine, RiZoomInLine } from "@remixicon/react";
import styles from "./ZoomableImage.module.css";

type ZoomableImageProps = {
  src: string;
  alt: string;
  // Classes for the thumbnail image, so it keeps its place in the layout.
  className?: string;
  // Classes for the clickable wrapper around the thumbnail.
  buttonClassName?: string;
};

// An image that opens full screen when clicked. The overlay is a modal
// <dialog>, so Escape closes it and focus stays inside while it's open.
const ZoomableImage = ({
  src,
  alt,
  className,
  buttonClassName,
}: ZoomableImageProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className={
          buttonClassName
            ? `${styles.trigger} ${buttonClassName}`
            : styles.trigger
        }
        onClick={open}
        aria-label={`View larger: ${alt}`}
      >
        <img src={src} alt={alt} className={className} />
        <span className={styles.badge} aria-hidden="true">
          <RiZoomInLine size={18} />
        </span>
      </button>
      {/* Portaled to <body> so the carousel's drag handlers and overflow
          don't reach the overlay. */}
      {createPortal(
        <dialog
          ref={dialogRef}
          className={styles.overlay}
          aria-label={alt}
          // A click on the dark area around the image closes it.
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <img src={src} alt={alt} className={styles.fullImage} />
          <button
            type="button"
            className={styles.close}
            onClick={close}
            aria-label="Close"
          >
            <RiCloseLine size={24} />
          </button>
        </dialog>,
        document.body,
      )}
    </>
  );
};

export default ZoomableImage;
