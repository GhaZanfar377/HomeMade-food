import { useState } from "react";
import { FaUtensils, FaStar, FaPlus, FaCheck } from "react-icons/fa";
import { formatPrice } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";
import "./DishCard.css";

// onSelect = card click (popup later)
// onAdd = Add button click
function DishCard({ dish, onSelect }) {
  const soldOut = !dish.is_available;
  const { addItem } = useCart();

  // true for 1.5 seconds after adding, so the button shows "Added!"
  const [added, setAdded] = useState(false);

  // Add button click should NOT open the popup
  function handleAdd(e) {
    e.stopPropagation();
    addItem({ ...dish, type: "dish" }); // type "dish" is needed for the cart
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  // Lets keyboard users open the card with Enter
  function handleKeyDown(e) {
    if (e.key === "Enter" && e.target === e.currentTarget) onSelect(dish);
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
            <FaUtensils /> {dish.serves}
          </span>
          {dish.rating && (
            <span>
              <FaStar className="dish-card-star" /> {dish.rating}
            </span>
          )}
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
            ) : added ? (
              <>
                <FaCheck /> Added!
              </>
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
