import { FiClock } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { getCookProfile } from "../../services/api";
import { to12Hour } from "../../utils/dateHelpers";
import "./PreorderNotice.css";

function PreorderNotice() {
  const { data } = useFetch(getCookProfile);
  const lastCutoff = data?.preorder_cutoff_time;

  // Nothing to show while loading or on error
  if (!lastCutoff) return null;

  return (
    <p className="preorder-notice">
      <FiClock aria-hidden="true" /> Order before {to12Hour(lastCutoff)} for
      same-day delivery
    </p>
  );
}

export default PreorderNotice;
