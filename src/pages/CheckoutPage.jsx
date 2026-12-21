import { useState } from "react";
import { Navigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getDeliverySlots } from "../services/api";
import { useCart } from "../context/CartContext";
import CartSummary from "../components/cart/CartSummary";
import ErrorMessage from "../components/common/ErrorMessage";
import { toDateInputValue } from "../utils/dateHelpers";
import { isSlotAvailable } from "../utils/slots";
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

function CheckoutPage() {
  const { items, subtotal, promo } = useCart();
  const slotsReq = useFetch(getDeliverySlots);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Empty (or too small) cart goes back to the cart page
  if (items.length === 0 || subtotal < MINIMUM_ORDER) {
    return <Navigate to="/cart" replace />;
  }

  const slots = (slotsReq.data || []).filter((slot) => slot.is_active);

  const promoAllowed = promo && subtotal >= (promo.min_order_amount || 0);
  const discount = calculateDiscount(subtotal, promoAllowed ? promo : null);
  const total = calculateTotal(subtotal, discount, DELIVERY_CHARGES);

  // Your validators + one extra check: is the slot still open?
  function validate(values) {
    const result = validateCheckout(values);
    const slot = slots.find((s) => String(s.id) === values.slotId);
    if (slot && !isSlotAvailable(slot, values.date)) {
      result.slotId = "This time is closed. Please choose another";
    }
    return result;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    // A new date may close the old slot, so reset it
    if (name === "date") next.slotId = "";
    setForm(next);
    setErrors({ ...errors, [name]: undefined });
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

    console.log("Order form data:", cleanForm);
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

  const allClosed =
    form.date &&
    slots.length > 0 &&
    slots.every((slot) => !isSlotAvailable(slot, form.date));

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      {slotsReq.error && (
        <ErrorMessage
          message="Could not load delivery times."
          onRetry={slotsReq.refetch}
        />
      )}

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

        <label htmlFor="date">Delivery date</label>
        <select {...fieldProps("date")}>
          <option value="">Choose a date</option>
          {getDateOptions().map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {showError("date")}

        <label htmlFor="slotId">Time slot</label>
        <select {...fieldProps("slotId")} disabled={!form.date}>
          <option value="">
            {slotsReq.loading ? "Loading..." : "Choose a time"}
          </option>
          {slots.map((slot) => {
            const open = isSlotAvailable(slot, form.date);
            return (
              <option key={slot.id} value={slot.id} disabled={!open}>
                {slot.label} ({slot.start_time} - {slot.end_time})
                {open ? "" : " - Closed"}
              </option>
            );
          })}
        </select>
        {allClosed && <p>Today is fully closed. Please pick tomorrow 🌙</p>}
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

        <button type="submit" className="checkout-page__button">
          Order on WhatsApp
        </button>
      </form>
    </main>
  );
}

export default CheckoutPage;
