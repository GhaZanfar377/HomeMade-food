import { formatPrice } from "../../utils/formatPrice";
import "./CartSummary.css";

function CartSummary({ subtotal, discount, delivery, total }) {
  return (
    <div className="cart-summary">
      <div className="cart-summary__row">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      {/* Only shows when there is a discount */}
      {discount > 0 && (
        <div className="cart-summary__row">
          <span>Discount</span>
          <span>- {formatPrice(discount)}</span>
        </div>
      )}

      <div className="cart-summary__row">
        <span>Delivery</span>
        <span>{formatPrice(delivery)}</span>
      </div>

      <div className="cart-summary__row cart-summary__row--total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  );
}

export default CartSummary;
