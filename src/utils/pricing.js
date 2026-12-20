export function calculateDiscount(subtotal, promo) {
  if (!promo) return 0;
  if (promo.type === "percentage") {
    return Math.round((subtotal * promo.value) / 100);
  }
  if (promo.type === "fixed") {
    return Math.min(promo.value, subtotal); // never more than the subtotal
  }
  return 0;
}
export function calculateTotal(subtotal, discount, deliveryCharge) {
  if (subtotal === 0) return 0; // empty cart = no delivery charge
  return Math.max(subtotal - discount, 0) + deliveryCharge;
}
