import useFetch from "../hooks/useFetch";
import { getDeals, getDishes } from "../services/api";
import { isDealActive } from "../utils/isDealActive";
import DealCard from "../components/deals/DealCard";
import "./DealsPage.css";
import usePageTitle from "../hooks/usePageTitle";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

function DealsPage() {
  const deals = useFetch(getDeals);
  const dishes = useFetch(getDishes);
  usePageTitle("Deals");

  if (deals.loading || dishes.loading) {
    return (
      <main className="deals-page">
        <Loader text="Loading tasty deals..." />
      </main>
    );
  }

  if (deals.error || dishes.error) {
    return (
      <main className="deals-page" role="alert">
        <ErrorMessage
          message={deals.error || dishes.error}
          onRetry={() => {
            deals.refetch();
            dishes.refetch();
          }}
        />
      </main>
    );
  }

  const activeDeals = deals.data.filter(isDealActive);

  return (
    <main className="deals-page">
      <h1>Deals</h1>

      {activeDeals.length === 0 ? (
        <p>No deals right now. Please check again soon.</p>
      ) : (
        <div className="deals-page__grid">
          {activeDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} dishes={dishes.data} />
          ))}
        </div>
      )}
    </main>
  );
}

export default DealsPage;
