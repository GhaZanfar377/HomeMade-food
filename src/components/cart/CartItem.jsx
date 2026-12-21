import { formatPrice } from "../../utils/formatPrice";
import "./CartItem.css";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

function CartItem({ item, setQuantity, removeItem }) {
  return (
    <li className="cart-item">
      <img className="cart-item__image" src={item.image} alt={item.name} />

      <div className="cart-item__info">
        <h3 className="cart-item__name">{item.name}</h3>
        <p className="cart-item__price">{formatPrice(item.price)} each</p>

        <div className="cart-item__quantity">
          {/* Stops at 1. Use Remove to delete the item */}
          <button
            type="button"
            onClick={() => setQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            aria-label={`Decrease ${item.name}`}
          >
            <FiMinus aria-hidden="true" />
          </button>
          <span>{item.quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= 20}
            aria-label={`Increase ${item.name}`}
          >
            <FiPlus aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="cart-item__side">
        <strong>{formatPrice(item.price * item.quantity)}</strong>
        <button
          type="button"
          className="cart-item__remove"
          onClick={() => removeItem(item.id)}
        >
          <FiTrash2 aria-hidden="true" /> Remove
        </button>
      </div>
    </li>
  );
}

export default CartItem;
