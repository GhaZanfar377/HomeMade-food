import { useState } from "react";
import { FaRegCommentDots } from "react-icons/fa";
import ReviewCard from "../components/reviews/ReviewCard";
import Rating from "../components/common/Rating";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import useFetch from "../hooks/useFetch";
import usePageTitle from "../hooks/usePageTitle";
import { getReviews, getDishes } from "../services/api";
import "./ReviewsPage.css";

const filters = [
  { id: "all", label: "All" },
  { id: "service", label: "Service and delivery" },
  { id: "dishes", label: "About dishes" },
];

function ReviewsPage() {
  usePageTitle("Reviews");
  const [filter, setFilter] = useState("all");

  const reviews = useFetch(getReviews);
  const dishes = useFetch(getDishes);

  if (reviews.loading || dishes.loading) {
    return <Loader text="Loading reviews..." />;
  }

  if (reviews.error) {
    return (
      <ErrorMessage
        message={reviews.error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  const allReviews = reviews.data || [];
  const total = allReviews.length;

  // guard: never divide by zero
  const sum = allReviews.reduce((acc, review) => acc + review.rating, 0);
  const average = total > 0 ? sum / total : 0;

  // filter first, then newest first
  const shown = allReviews
    .filter((review) => {
      if (filter === "service") return review.dish_id === null;
      if (filter === "dishes") return review.dish_id !== null;
      return true;
    })
    .sort((a, b) => b.created_at.localeCompare(a.created_at));

  function getLabel(review) {
    if (review.dish_id === null) return "Service and delivery";
    const dish = (dishes.data || []).find((d) => d.id === review.dish_id);
    return dish ? dish.name : "About a dish";
  }

  return (
    <div className="reviews-page">
      <h1 className="reviews-title">Customer reviews</h1>

      {total > 0 && (
        <div className="reviews-summary">
          <p className="reviews-average">{average.toFixed(1)}</p>
          <Rating value={average} showNumber={false} />
          <p>
            {total} {total === 1 ? "review" : "reviews"}
          </p>
        </div>
      )}

      <div className="reviews-filters">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`reviews-filter ${filter === item.id ? "active" : ""}`}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="reviews-empty">
          <FaRegCommentDots className="reviews-empty-icon" aria-hidden="true" />
          <p>No reviews here yet. Check back soon!</p>
        </div>
      ) : (
        <div className="reviews-grid">
          {shown.map((review) => (
            <div className="reviews-item" key={review.id}>
              <p className="reviews-label">{getLabel(review)}</p>
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReviewsPage;
