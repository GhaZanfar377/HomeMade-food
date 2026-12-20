import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import "./ImageLightbox.css";

// src = picture link, alt = picture text, onClose = function that closes it
function ImageLightbox({ src, alt, onClose }) {
  // Close when the user presses the Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);

    // Clean up when the lightbox closes
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    // Clicking the dark area closes it
    <div className="lightbox" onClick={onClose}>
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close picture"
      >
        <FaTimes />
      </button>

      {/* stopPropagation = clicking the picture itself does NOT close it */}
      <img
        className="lightbox-image"
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export default ImageLightbox;
