import { FaUtensils, FaStar, FaPlus } from "react-icons/fa";
import { formatPrice } from "../../utils/formatPrice";
import "./DishCard.css";

// onSelect = card click (popup later)
// onAdd = Add button click
function DishCard({ dish, onSelect, onAdd }) {
  const soldOut = !dish.is_available;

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
  );
}

export default DishCard;
