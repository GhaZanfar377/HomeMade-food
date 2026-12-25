import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";
import "./ImageLightbox.css";

// src = picture link, alt = picture text, onClose = function that closes it
function ImageLightbox({ src, alt, onClose }) {
  const [zoomed, setZoomed] = useState(false);

  // Close when the user presses the Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);

    // Clean up when the lightbox closes
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return createPortal(
    // Clicking the dark area closes it
    <div
      className="lightbox"
      onClick={(e) => {
        e.stopPropagation(); // don't click the card behind
        onClose();
      }}
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close picture"
      >
        <FaTimes />
      </button>

      {/* stopPropagation = clicking the picture itself does NOT close it */}
      <img
        className={zoomed ? "lightbox-image is-zoomed" : "lightbox-image"}
        src={src}
        alt={alt}
        onClick={(e) => {
          e.stopPropagation();
          setZoomed(!zoomed); // tap to zoom in and out
        }}
      />
    </div>,
    document.body,
  );
}

export default ImageLightbox;
