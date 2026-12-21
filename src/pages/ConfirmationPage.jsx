import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import usePageTitle from "../hooks/usePageTitle";
import { formatPrice } from "../utils/formatPrice";
import "./ConfirmationPage.css";

// Read the saved order. Broken data gives null.
function readLastOrder() {
  try {
    return JSON.parse(sessionStorage.getItem("lastOrder"));
  } catch {
    return null;
  }
}

function ConfirmationPage() {
  usePageTitle("Order Confirmation");
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [order] = useState(readLastOrder); // read only once
  const [sent, setSent] = useState(false);

  if (!order?.link) return <Navigate to="/menu" replace />;

  // Customer says the message is sent
  function handleSent() {
    clearCart();
    sessionStorage.removeItem("lastOrder");
    setSent(true);
  }

  if (sent) {
    return (
      <main className="confirmation-page">
        <FiCheckCircle className="confirmation-page__icon" aria-hidden="true" />
        <h1>Order sent, {order.customerName}!</h1>
        <p>The cook will confirm your order on WhatsApp.</p>
        <p>Delivery: {order.deliveryText}</p>
        <button
          type="button"
          className="confirmation-page__button"
          onClick={() => navigate("/menu", { replace: true })}
        >
          Back to menu
        </button>
      </main>
    );
  }
  return (
    <main className="confirmation-page">
      <FiCheckCircle className="confirmation-page__icon" aria-hidden="true" />
      <h1>Almost done, {order.customerName}!</h1>

      <p className="confirmation-page__reminder">
        Your order is not sent until you press Send in WhatsApp
      </p>

      <p>
        {order.itemCount} item(s), total{" "}
        <strong>{formatPrice(order.total)}</strong>
      </p>
      <p>Delivery: {order.deliveryText}</p>

      <h2>What happens next</h2>
      <ol className="confirmation-page__steps">
        <li>Press Send in WhatsApp</li>
        <li>The cook confirms your order on WhatsApp</li>
        <li>Pay cash when your food arrives</li>
      </ol>

      <a
        href={order.link}
        target="_blank"
        rel="noopener noreferrer"
        className="confirmation-page__button"
      >
        Open WhatsApp again
      </a>

      <button
        type="button"
        className="confirmation-page__button confirmation-page__button--outline"
        onClick={handleSent}
      >
        Yes, I pressed Send
      </button>
    </main>
  );
}

export default ConfirmationPage;
