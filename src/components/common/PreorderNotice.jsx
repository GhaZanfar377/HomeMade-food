import { FiClock } from "react-icons/fi";
import { contactInfo } from "../../data/contactInfo";
import { to12Hour } from "../../utils/dateHelpers";
import "./PreorderNotice.css";

function PreorderNotice() {
  const lastCutoff = contactInfo.preorderCutoff;

  return (
    <p className="preorder-notice">
      <FiClock aria-hidden="true" /> Order before {to12Hour(lastCutoff)} for
      same-day delivery
    </p>
  );
}

export default PreorderNotice;
