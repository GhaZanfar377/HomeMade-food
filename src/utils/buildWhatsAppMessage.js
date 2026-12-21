import { formatPrice } from "./formatPrice";

export function buildWhatsAppMessage({
  customer,
  items,
  totals,
  deliveryText,
}) {
  const lines = [];
  lines.push("New Order \u{1F35B}");
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Address: ${customer.address}`);
  lines.push(`Delivery: ${deliveryText}`);
  lines.push("Items:");
  items.forEach((item, index) => {
    const lineTotal = formatPrice(item.price * item.quantity);
    lines.push(`${index + 1}. ${item.name} x ${item.quantity} = ${lineTotal}`);
  });
  lines.push(`Subtotal: ${formatPrice(totals.subtotal)}`);
  if (totals.discount > 0)
    lines.push(`Discount: ${formatPrice(totals.discount)}`);
  lines.push(`Delivery Charges: ${formatPrice(totals.delivery)}`);
  lines.push(`Total: ${formatPrice(totals.total)}`);
  lines.push("Payment: Cash on Delivery");
  if (customer.notes) lines.push(`Note: ${customer.notes}`);
  return lines.join("\n");
}

// phone example: "923001234567" (digits only, with country code)
export function buildWhatsAppLink(phone, message) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
