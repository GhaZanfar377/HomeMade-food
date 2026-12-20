import { useState } from "react";
import { FaUtensils, FaStar, FaPlus } from "react-icons/fa";
import ImageLightbox from "../common/ImageLightbox";
import { formatPrice } from "../../utils/formatPrice";
import "./DishCard.css";

// onSelect = card click (popup later)
// onAdd = Add button click
function DishCard({ dish, onSelect, onAdd }) {
  const soldOut = !dish.is_available;

  // true = the big picture is open
  const [showImage, setShowImage] = useState(false);

  // Picture click should NOT open the dish popup
  function handleImageClick(e) {
    e.stopPropagation();
    setShowImage(true);
  }

  // Add button click should NOT open the popup
  function handleAdd(e) {
    e.stopPropagation();
    onAdd(dish);
  }

  // Lets keyboard users open the card with Enter
  function handleKeyDown(e) {
    if (e.key === "Enter") onSelect(dish);
  }

  return (
    <>
      <article
        className={`dish-card ${soldOut ? "sold-out" : ""}`}
        onClick={() => onSelect(dish)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
        <div className="dish-card-image-wrap">
          <img
            className="dish-card-image"
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            onClick={handleImageClick}
          />
          {soldOut && <span className="dish-card-badge">Sold out</span>}
        </div>

        <div className="dish-card-body">
          <h3 className="dish-card-name">{dish.name}</h3>
          <p className="dish-card-desc">{dish.description}</p>

          <div className="dish-card-meta">
            <span>
              <FaUtensils /> {dish.serving_size}
            </span>
            <span>
              <FaStar className="dish-card-star" /> {dish.rating}
            </span>
          </div>

          <div className="dish-card-footer">
            <span className="dish-card-price">{formatPrice(dish.price)}</span>
            <button
              className="dish-card-add"
              onClick={handleAdd}
              disabled={soldOut}
            >
              {soldOut ? (
                "Unavailable"
              ) : (
                <>
                  <FaPlus /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </article>
      {/* Lives outside the card, so clicks here never trigger onSelect */}
      {showImage && (
        <ImageLightbox
          src={dish.image}
          alt={dish.name}
          onClose={() => setShowImage(false)}
        />
      )}
    </>
  );
}

export default DishCard;
