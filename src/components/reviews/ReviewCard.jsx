import Rating from "../common/Rating";
import { formatDate } from "../../utils/dateHelpers";
import "./ReviewCard.css";

function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-card-top">
        <span className="review-card-person">
          {/* First letter of the name inside a circle */}
          <span className="review-card-avatar" aria-hidden="true">
            {(review.customer_name || "?").trim().charAt(0).toUpperCase()}
          </span>
          <strong className="review-card-name">{review.customer_name}</strong>
        </span>
        <span className="review-card-date">
          {formatDate(review.created_at)}
        </span>
      </div>

      <Rating value={review.rating} showNumber={false} />

      <p className="review-card-comment">{review.comment}</p>
    </div>
  );
}

export default ReviewCard;
