import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  buildWhatsAppMessage,
  buildWhatsAppLink,
} from "../utils/buildWhatsAppMessage";
import useFetch from "../hooks/useFetch";
import { getCookProfile } from "../services/api";
import { useCart } from "../context/CartContext";
import CartSummary from "../components/cart/CartSummary";
import { toDateInputValue, to12Hour } from "../utils/dateHelpers";
import { validateCheckout } from "../utils/validators";
import { calculateDiscount, calculateTotal } from "../utils/pricing";
import { DELIVERY_CHARGES, MINIMUM_ORDER } from "../utils/cartRules";
import "./CheckoutPage.css";

const emptyForm = {
  name: "",
  phone: "",
  address: "",
  date: "",
  slotId: "",
  notes: "",
};

// Today, tomorrow and the day after
function getDateOptions() {
  return ["Today", "Tomorrow", "Day after tomorrow"].map((label, offset) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return { label, value: toDateInputValue(date) };
  });
}

// Delivery rules: change these for your client
const OPEN_TIME = "13:00";
const CLOSE_TIME = "21:00";
const NOTICE_MINUTES = 120;

// "17:30" becomes 1050 minutes
function toMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

// Returns an error text, or "" if the time is fine
function checkTime(date, time, cutoff) {
  if (time < OPEN_TIME || time > CLOSE_TIME) {
    return "We deliver from 1:00 PM to 9:00 PM";
  }

  const now = new Date();
  if (date !== toDateInputValue(now)) return "";

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  if (cutoff && nowMinutes >= toMinutes(cutoff)) {
    return "Today's orders are closed. Choose another date";
  }
  if (toMinutes(time) < nowMinutes + NOTICE_MINUTES) {
    return "Choose a time at least 2 hours from now";
  }
  return "";
}

function CheckoutPage() {
  const { items, subtotal, promo, itemCount } = useCart();
  const navigate = useNavigate();
  const cookReq = useFetch(getCookProfile);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Empty (or too small) cart goes back to the cart page
  if (items.length === 0 || subtotal < MINIMUM_ORDER) {
    return <Navigate to="/cart" replace />;
  }

  const promoAllowed = promo && subtotal >= (promo.min_order_amount || 0);
  const discount = calculateDiscount(subtotal, promoAllowed ? promo : null);
  const total = calculateTotal(subtotal, discount, DELIVERY_CHARGES);

  // Your validators + one extra check: is the slot still open?
  function validate(values) {
    const result = validateCheckout(values);
    // slotId now holds the typed time, like "18:30"
    if (values.slotId) {
      const cutoff = cookReq.data?.preorder_cutoff_time;
      const problem = checkTime(values.date, values.slotId, cutoff);
      if (problem) result.slotId = problem;
    }
    return result;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    const cleared = { ...errors, [name]: undefined };
    // A new date can make an old time error wrong
    if (name === "date") cleared.slotId = undefined;
    setErrors(cleared);
  }

  function handleBlur(e) {
    const { name } = e.target;
    const result = validate(form);
    setErrors((old) => ({ ...old, [name]: result[name] }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Trim all values
    const cleanForm = {};
    Object.keys(form).forEach((key) => {
      cleanForm[key] = form[key].trim();
    });
    setForm(cleanForm);

    const result = validate(cleanForm);
    setErrors(result);
    if (Object.keys(result).length > 0) return;

    const dateOption = getDateOptions().find((o) => o.value === cleanForm.date);

    // Page left open past midnight: the old date is gone
    if (!dateOption) {
      setErrors({ date: "Please choose the date again" });
      return;
    }

    const deliveryText = `${dateOption.label}, ${to12Hour(cleanForm.slotId)}`;

    const message = buildWhatsAppMessage({
      customer: cleanForm,
      items,
      totals: { subtotal, discount, delivery: DELIVERY_CHARGES, total },
      deliveryText,
    });
    const link = buildWhatsAppLink(cookReq.data.phone_whatsapp, message);

    sessionStorage.setItem(
      "lastOrder",
      JSON.stringify({
        link,
        total,
        customerName: cleanForm.name,
        deliveryText,
        itemCount,
      }),
    );

    window.open(link, "_blank", "noopener,noreferrer");
    navigate("/confirmation");
  }

  // Props that every field needs
  function fieldProps(name) {
    return {
      id: name,
      name,
      value: form[name],
      onChange: handleChange,
      onBlur: handleBlur,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }

  function showError(name) {
    if (!errors[name]) return null;
    return (
      <p id={`${name}-error`} className="checkout-page__error">
        {errors[name]}
      </p>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <form className="checkout-page__form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input type="text" autoComplete="name" {...fieldProps("name")} />
        {showError("name")}

        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          autoComplete="tel"
          placeholder="0300-1234567"
          {...fieldProps("phone")}
        />
        {showError("phone")}

        <label htmlFor="address">Address</label>
        <textarea
          rows="3"
          autoComplete="street-address"
          {...fieldProps("address")}
        />
        {showError("address")}

        <fieldset
          className="checkout-page__group"
          aria-describedby={errors.date ? "date-error" : undefined}
        >
          <legend>Delivery date</legend>
          {getDateOptions().map((option) => (
            <label key={option.value} className="checkout-page__chip">
              <input
                type="radio"
                name="date"
                value={option.value}
                checked={form.date === option.value}
                onChange={handleChange}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
        {showError("date")}

        <label htmlFor="slotId">Delivery time (1:00 PM to 9:00 PM)</label>
        <input
          type="time"
          min={OPEN_TIME}
          max={CLOSE_TIME}
          {...fieldProps("slotId")}
        />
        {showError("slotId")}

        <label htmlFor="notes">Notes (optional)</label>
        <textarea rows="2" {...fieldProps("notes")} />

        <CartSummary
          subtotal={subtotal}
          discount={discount}
          delivery={DELIVERY_CHARGES}
          total={total}
        />

        <p>Payment: Cash on Delivery</p>

        <button
          type="submit"
          className="checkout-page__button"
          disabled={!cookReq.data}
        >
          Order on WhatsApp
        </button>
      </form>
    </main>
  );
}

export default CheckoutPage;
