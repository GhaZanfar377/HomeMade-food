import useFetch from "../../hooks/useFetch";
import { getDeliverySlots } from "../../services/api";
import "./PreorderNotice.css";

// "17:00" becomes "5:00 PM"
function to12Hour(time) {
  const [hour, minute] = time.split(":").map(Number);
  const period = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${period}`;
}

function PreorderNotice() {
  const { data } = useFetch(getDeliverySlots);

  // Latest cutoff of all active slots
  const cutoffs = (data || [])
    .filter((slot) => slot.is_active)
    .map((slot) => slot.cutoff_time)
    .sort();
  const lastCutoff = cutoffs[cutoffs.length - 1];

  // Nothing to show while loading or on error
  if (!lastCutoff) return null;

  return (
    <p className="preorder-notice">
      ⏰ Order before {to12Hour(lastCutoff)} for same-day delivery
    </p>
  );
}

export default PreorderNotice;
