export function isValidPhone(phone) {
  const cleaned = phone.replace(/[\s-]/g, "");
  return /^(03\d{9}|\+?923\d{9})$/.test(cleaned);
}
export function validateCheckout(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name";
  if (!isValidPhone(values.phone)) {
    errors.phone = "Enter a valid number like 0300-1234567";
  }
  if (values.address.trim().length < 10) {
    errors.address = "Please enter your full address";
  }
  if (!values.date) errors.date = "Choose a delivery date";
  if (!values.slotId) errors.slotId = "Choose a delivery time";
  return errors; // empty object means everything is fine
}
