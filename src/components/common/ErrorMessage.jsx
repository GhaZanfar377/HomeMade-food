import { FaExclamationTriangle } from "react-icons/fa";
import "./ErrorMessage.css";

// message = friendly text to show
// onRetry = function that runs when "Try again" is clicked
function ErrorMessage({
  message = "Something went wrong. Please try again.",
  onRetry,
}) {
  return (
    <div className="error-message">
      <p className="error-message-emoji">
        <FaExclamationTriangle />
      </p>
      <p className="error-message-text">{message}</p>

      {/* Show the button only if a retry function was given */}
      {onRetry && (
        <button className="error-message-button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
