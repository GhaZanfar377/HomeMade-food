import { Link, useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import Hero from "../components/home/Hero";
import HowItWorks from "../components/home/HowItWorks";
import PreorderNotice from "../components/common/PreorderNotice";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import DishCard from "../components/menu/DishCard";
import DealCard from "../components/deals/DealCard";
import ReviewCard from "../components/reviews/ReviewCard";
import useFetch from "../hooks/useFetch";
import usePageTitle from "../hooks/usePageTitle";
import { getDishes, getDeals, getReviews } from "../services/api";
import { isDealActive } from "../utils/isDealActive";
import "./HomePage.css";

// reload the page when "Try again" is clicked
const reload = () => window.location.reload();

function HomePage() {
  usePageTitle("Home");
  const navigate = useNavigate();

  const dishes = useFetch(getDishes);
  const deals = useFetch(getDeals);
  const reviews = useFetch(getReviews);

  // "|| []" keeps the page safe while data is still loading
  const allDishes = dishes.data || [];
  const featured = allDishes.filter((dish) => dish.is_featured).slice(0, 6);
  const activeDeals = (deals.data || []).filter(isDealActive).slice(0, 3);

  // highest rating first, newest first if rating is the same
  const topReviews = [...(reviews.data || [])]
    .sort(
      (a, b) => b.rating - a.rating || b.created_at.localeCompare(a.created_at),
    )
    .slice(0, 3);

  return (
    <div className="home-page">
      <Hero />
      <PreorderNotice />

      <section className="home-section">
        <div className="home-section-head">
          <h2>Featured dishes</h2>
          <Link to="/menu">See full menu</Link>
        </div>
        {dishes.loading ? (
          <Loader text="Loading dishes..." />
        ) : dishes.error ? (
          <ErrorMessage message={dishes.error} onRetry={reload} />
        ) : (
          <div className="home-grid">
            {featured.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onSelect={() => navigate("/menu")}
              />
            ))}
          </div>
        )}
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2>Today’s deals</h2>
          <Link to="/deals">See all deals</Link>
        </div>
        {deals.loading || dishes.loading ? (
          <Loader text="Loading deals..." />
        ) : deals.error || dishes.error ? (
          <ErrorMessage onRetry={reload} />
        ) : activeDeals.length === 0 ? (
          <p>
            No deals today. Check our menu instead.{" "}
            <FaUtensils aria-hidden="true" />
          </p>
        ) : (
          <div className="home-grid">
            {activeDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} dishes={allDishes} />
            ))}
          </div>
        )}
      </section>

      <HowItWorks />

      <section className="home-section">
        <div className="home-section-head">
          <h2>Customer reviews</h2>
          <Link to="/reviews">Read all reviews</Link>
        </div>
        {reviews.loading ? (
          <Loader text="Loading reviews..." />
        ) : reviews.error ? (
          <ErrorMessage message={reviews.error} onRetry={reload} />
        ) : (
          <div className="home-grid">
            {topReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </section>

      <section className="home-cta">
        <h2>
          Hungry? Your food is waiting <FaUtensils aria-hidden="true" />
        </h2>
        <p>Build your cart and send your order in one tap.</p>
        <Link to="/menu" className="home-cta-button">
          Order now
        </Link>
      </section>
    </div>
  );
}

export default HomePage;
