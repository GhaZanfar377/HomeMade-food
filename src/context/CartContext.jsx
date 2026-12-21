import { createContext, useContext, useReducer, useEffect } from "react";

// The key we use to save the cart in the browser
const STORAGE_KEY = "homeKitchenCart";
const MAX_QUANTITY = 20;

const emptyCart = { items: [], promo: null };

// Read the saved cart. If anything is broken, start with an empty cart.
function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return emptyCart;

    const parsed = JSON.parse(saved);

    // Make sure the saved data really looks like a cart
    if (!parsed || !Array.isArray(parsed.items)) return emptyCart;

    return {
      items: parsed.items,
      promo: parsed.promo || null,
    };
  } catch {
    // Bad JSON must not crash the app 😎
    return emptyCart;
  }
}

// Keep a quantity between 1 and 20
function limitQuantity(quantity) {
  return Math.min(quantity, MAX_QUANTITY);
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { item, quantity } = action.payload;

      // Ignore sold-out dishes
      if (item.type === "dish" && item.is_available === false) {
        return state;
      }

      const existing = state.items.find((i) => i.id === item.id);

      // Already in the cart: just increase the quantity
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === item.id
              ? { ...i, quantity: limitQuantity(i.quantity + quantity) }
              : i,
          ),
        };
      }

      // New item: keep only the fields the cart needs
      const newItem = {
        id: item.id,
        type: item.type,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: limitQuantity(quantity),
      };

      return { ...state, items: [...state.items, newItem] };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case "SET_QUANTITY": {
      const { id, quantity } = action.payload;

      // Quantity 0 (or less) means remove the item
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.id !== id),
        };
      }

      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity: limitQuantity(quantity) } : i,
        ),
      };
    }

    case "CLEAR_CART":
      return { items: [], promo: null };

    case "APPLY_PROMO":
      return { ...state, promo: action.payload };

    case "REMOVE_PROMO":
      return { ...state, promo: null };

    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Lazy initializer: loadInitialState runs only once
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    loadInitialState,
  );

  // Save to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or blocked: the cart still works, just not saved
    }
  }, [state]);

  // These two are calculated, not stored
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );

  // Helper functions the components will call
  const addItem = (item, quantity = 1) =>
    dispatch({ type: "ADD_ITEM", payload: { item, quantity } });

  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });

  const setQuantity = (id, quantity) =>
    dispatch({ type: "SET_QUANTITY", payload: { id, quantity } });

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  // promo should look like { code, type, value }
  const applyPromo = (promo) =>
    dispatch({
      type: "APPLY_PROMO",
      payload: {
        code: promo.code,
        type: promo.type,
        value: promo.value,
        min_order_amount: promo.min_order_amount,
      },
    });

  const removePromo = () => dispatch({ type: "REMOVE_PROMO" });

  const value = {
    items: state.items,
    promo: state.promo,
    itemCount,
    subtotal,
    addItem,
    removeItem,
    setQuantity,
    clearCart,
    applyPromo,
    removePromo,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// The custom hook: use this inside any component
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
