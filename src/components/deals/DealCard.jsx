import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { validatePromo } from "../../services/api";
import { formatPrice } from "../../utils/formatPrice";
import "./DealCard.css";
import ImageLightbox from "../common/ImageLightbox";

// The small label on the card
function getBadge(deal) {
  if (deal.type === "percentage") return `${deal.discount_value}% off`;
  if (deal.type === "fixed") return `${formatPrice(deal.discount_value)} off`;
  return "Combo";
}

function DealCard({ deal, dishes }) {
  const { subtotal, addItem, applyPromo } = useCart();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { ok, text }
  const [viewing, setViewing] = useState(false); // is the photo open?

  const isCombo = deal.type === "combo";

  // items can be [1, 2] or [{ dish_id: 1, quantity: 2 }]
  const included = (deal.items || [])
    .map((item) => {
      const id = typeof item === "object" ? item.dish_id : item;
      const dish = dishes.find((d) => d.id === id);
      return dish && { ...dish, count: item.quantity || 1 };
    })
    .filter(Boolean);

  const soldOut = included.some((dish) => dish.is_available === false);

  function handleAddCombo() {
    addItem({
      id: `deal-${deal.id}`,
      type: "combo",
      name: deal.title,
      price: deal.combo_price,
      image: deal.image,
      quantity: 1,
    });
    setResult({ ok: true, text: "Combo added to your cart 🛒" });
  }

  async function handleApply() {
    setLoading(true);
    setResult(null);

    try {
      const response = await validatePromo(deal.promo_code, subtotal);
      if (response.valid) applyPromo(response);
      setResult({ ok: response.valid, text: response.message });
    } catch {
      setResult({ ok: false, text: "Could not check the code. Try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className="deal-card">
      <img
        className="deal-card__image"
        onClick={() => setViewing(true)}
        onKeyDown={(e) => e.key === "Enter" && setViewing(true)}
        tabIndex={0}
        style={{ cursor: "pointer" }}
        src={deal.image}
        alt={deal.title}
        loading="lazy"
      />

      {viewing && (
        <ImageLightbox
          src={deal.image}
          alt={deal.title}
          onClose={() => setViewing(false)}
        />
      )}

      <div className="deal-card__body">
        <span className="deal-card__badge">{getBadge(deal)}</span>
        <h2>{deal.title}</h2>
        <p>{deal.description}</p>

        {included.length > 0 && (
          <ul className="deal-card__dishes">
            {included.map((dish) => (
              <li key={dish.id}>
                {dish.count} × {dish.name}
              </li>
            ))}
          </ul>
        )}

        {isCombo ? (
          <>
            <strong>{formatPrice(deal.combo_price)}</strong>
            <button
              type="button"
              className="deal-card__button"
              onClick={handleAddCombo}
              disabled={soldOut}
            >
              {soldOut ? "Sold out" : "Add combo to cart"}
            </button>
          </>
        ) : (
          <>
            <code className="deal-card__code">{deal.promo_code}</code>
            <button
              type="button"
              className="deal-card__button"
              onClick={handleApply}
              disabled={loading}
            >
              {loading ? "Checking..." : "Apply code"}
            </button>
          </>
        )}

        {result && (
          <p
            className={`deal-card__message ${result.ok ? "deal-card__message--success" : "deal-card__message--error"}`}
            role="status"
          >
            {result.ok && <FaCheck aria-hidden="true" />} {result.text}{" "}
            <Link to="/cart">View cart</Link>
          </p>
        )}
      </div>
    </article>
  );
}

export default DealCard;
