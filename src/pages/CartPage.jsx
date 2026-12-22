import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import PromoCodeBox from "../components/cart/PromoCodeBox";
import { calculateDiscount, calculateTotal } from "../utils/pricing";
import { formatPrice } from "../utils/formatPrice";
import "./CartPage.css";
import usePageTitle from "../hooks/usePageTitle";
import { DELIVERY_CHARGES, MINIMUM_ORDER } from "../utils/cartRules";
import PreorderNotice from "../components/common/PreorderNotice";

function CartPage() {
  const { items, subtotal, promo, setQuantity, removeItem, clearCart } =
    useCart();
  usePageTitle("Cart");

  // Empty cart
  if (items.length === 0) {
    return (
      <main className="cart-page cart-page--empty">
        <FiShoppingCart size={48} aria-hidden="true" />
        <h1>Your cart is empty</h1>
        <p>Your stomach is filing a complaint. Add some food!</p>
        <Link to="/menu" className="cart-page__button">
          Browse menu
        </Link>
      </main>
    );
  }

  const delivery = DELIVERY_CHARGES;
  // No discount if the cart is below the code's minimum
  const promoAllowed = promo && subtotal >= (promo.min_order_amount || 0);
  const discount = calculateDiscount(subtotal, promoAllowed ? promo : null);
  const total = calculateTotal(subtotal, discount, delivery);
  const missing = MINIMUM_ORDER - subtotal;
  const isBelowMinimum = missing > 0;

  return (
    <main className="cart-page">
      <h1>
        Your cart <FiShoppingCart aria-hidden="true" />
      </h1>

      <ul className="cart-page__list">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            setQuantity={setQuantity}
            removeItem={removeItem}
          />
        ))}
      </ul>

      <button type="button" className="cart-page__clear" onClick={clearCart}>
        Clear cart
      </button>

      <PreorderNotice />

      <PromoCodeBox />

      <CartSummary
        subtotal={subtotal}
        discount={discount}
        delivery={delivery}
        total={total}
      />

      {isBelowMinimum && (
        <p className="cart-page__warning" role="alert">
          Add {formatPrice(missing)} more to reach the minimum order.
        </p>
      )}

      {/* A link cannot be disabled, so we show a disabled button instead */}
      {isBelowMinimum ? (
        <button type="button" className="cart-page__button" disabled>
          Proceed to checkout
        </button>
      ) : (
        <Link to="/checkout" className="cart-page__button">
          Proceed to checkout
        </Link>
      )}
    </main>
  );
}

export default CartPage;
