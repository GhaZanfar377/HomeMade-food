import { useState, useEffect } from "react";
import { FaTimes, FaMinus, FaPlus, FaUtensils } from "react-icons/fa";
import useFetch from "../../hooks/useFetch";
import { getReviews } from "../../services/api";
import { formatPrice } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";
import Rating from "../common/Rating";
import ReviewCard from "../reviews/ReviewCard";
import "./DishModal.css";

const MIN_QTY = 1;
const MAX_QTY = 20;

function DishModal({ dish, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const soldOut = !dish.is_available;
  const { addItem } = useCart();

  // true for 1.5 seconds after adding, so the button shows "Added!"
  const [added, setAdded] = useState(false);

  // Add the chosen quantity to the cart, then show "Added!"
  function handleAdd() {
    addItem({ ...dish, type: "dish" }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  // Fetch reviews, then keep only this dish's reviewsconst soldOut = !dish.is_available;

  // Fetch reviews, then keep only this dish's reviews
  const reviewsReq = useFetch(getReviews);
  const reviews = (reviewsReq.data || []).filter(
    (review) => review.dish_id === dish.id,
  );

  // Close on Escape key (add listener, then clean it up)
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Lock page scroll while open, restore it when closed
  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, []);

  // Ingredients can be a list or a text
  const ingredientsText = Array.isArray(dish.ingredients)
    ? dish.ingredients.join(", ")
    : dish.ingredients;

  return (
    // Clicking the dark overlay closes the modal
    <div className="dish-modal-overlay" onClick={onClose}>
      <div
        className="dish-modal"
        role="dialog"
        aria-modal="true"
        aria-label={dish.name}
        onClick={(e) => e.stopPropagation()} // clicks inside do NOT close
      >
        <button
          className="dish-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <FaTimes />
        </button>

        {/* This part scrolls on its own */}
        <div className="dish-modal-content">
          <img className="dish-modal-image" src={dish.image} alt={dish.name} />

          <div className="dish-modal-body">
            <h2 className="dish-modal-name">{dish.name}</h2>

            <div className="dish-modal-meta">
              <span className="dish-modal-price">
                {formatPrice(dish.price)}
              </span>
              <span className="dish-modal-serving">
                <FaUtensils /> {dish.serving_size}
              </span>
              <Rating value={dish.rating} />
            </div>

            <p className="dish-modal-desc">{dish.description}</p>

            {ingredientsText && (
              <div className="dish-modal-section">
                <h3>Ingredients</h3>
                <p>{ingredientsText}</p>
              </div>
            )}

            <div className="dish-modal-section">
              <h3>Reviews</h3>

              {reviewsReq.loading && <p>Loading reviews...</p>}

              {reviewsReq.error && <p>Could not load reviews right now.</p>}

              {!reviewsReq.loading &&
                !reviewsReq.error &&
                reviews.length === 0 && <p>No reviews yet</p>}

              <div className="dish-modal-reviews">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer stays visible, so Add button is always reachable */}
        <div className="dish-modal-footer">
          {soldOut && (
            <p className="dish-modal-soldout">
              Sold out. This dish is not available right now.
            </p>
          )}

          <div className="dish-modal-actions">
            <div className="dish-modal-qty">
              <button
                onClick={() => setQuantity(quantity - 1)}
                disabled={quantity <= MIN_QTY}
                aria-label="Decrease quantity"
              >
                <FaMinus />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                disabled={quantity >= MAX_QTY}
                aria-label="Increase quantity"
              >
                <FaPlus />
              </button>
            </div>

            <button
              className="dish-modal-add"
              disabled={soldOut}
              onClick={handleAdd}
            >
              {added
                ? "Added! ✅"
                : `Add to cart · ${formatPrice(dish.price * quantity)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DishModal;
