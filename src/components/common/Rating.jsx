import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import "./Rating.css";

// value = number like 4.5, showNumber = show "4.5" next to stars
function Rating({ value = 0, showNumber = true }) {
  const stars = [];

  // Make 5 stars: full, half or empty
  for (let i = 1; i <= 5; i++) {
    if (value >= i) {
      stars.push(<FaStar key={i} />);
    } else if (value >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} />);
    } else {
      stars.push(<FaRegStar key={i} />);
    }
  }

  return (
    <span className="rating" aria-label={`Rated ${value} out of 5`}>
      <span className="rating-stars">{stars}</span>
      {showNumber && <span className="rating-number">{value}</span>}
    </span>
  );
}

export default Rating;
