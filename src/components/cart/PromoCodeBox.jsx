import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { validatePromo } from "../../services/api";
import { formatPrice } from "../../utils/formatPrice";
import "./PromoCodeBox.css";

function PromoCodeBox() {
  const { subtotal, promo, applyPromo, removePromo } = useCart();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault(); // stop page reload
    if (!code.trim()) return;

    setLoading(true);
    setMessage("");

    try {
      const response = await validatePromo(code, subtotal);
      if (response.valid) {
        applyPromo(response);
        setCode("");
      }
      setMessage(response.message);
    } catch {
      setMessage("Could not check the code. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleRemove() {
    removePromo();
    setMessage("");
  }

  // A code is already applied
  if (promo) {
    const missing = (promo.min_order_amount || 0) - subtotal;

    return (
      <div className="promo-box">
        <p className="promo-box__applied">Code {promo.code} applied</p>
        <button
          type="button"
          className="promo-box__remove"
          onClick={handleRemove}
        >
          Remove
        </button>
        {missing > 0 ? (
          <p role="alert">
            Add {formatPrice(missing)} more to get this discount.
          </p>
        ) : (
          message && <p role="status">{message}</p>
        )}
      </div>
    );
  }

  return (
    <form className="promo-box" onSubmit={handleSubmit}>
      <input
        className="promo-box__input"
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Promo code"
        aria-label="Promo code"
      />
      <button type="submit" className="promo-box__button" disabled={loading}>
        {loading ? "Checking..." : "Apply"}
      </button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}

export default PromoCodeBox;
