import { toDateInputValue } from "./dateHelpers";
// slot.cutoff_time looks like "14:00"
export function isSlotAvailable(slot, selectedDate) {
  const today = toDateInputValue(new Date());
  if (selectedDate !== today) return true; // future dates are always open
  const [hour, minute] = slot.cutoff_time.split(":").map(Number);
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes() < hour * 60 + minute;
}
