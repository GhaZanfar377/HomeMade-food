import { useState } from "react";
import { FaRegFrown } from "react-icons/fa";
import useFetch from "../hooks/useFetch";
import { getDishes, getCategories, getDeals } from "../services/api";
import { useCart } from "../context/CartContext";
import PreorderNotice from "../components/common/PreorderNotice";

import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import CategoryTabs from "../components/menu/CategoryTabs";
import SearchBar from "../components/menu/SearchBar";
import FilterBar from "../components/menu/FilterBar";
import DishCard from "../components/menu/DishCard";
import DishModal from "../components/menu/DishModal";
import "./MenuPage.css";
import usePageTitle from "../hooks/usePageTitle";

function MenuPage() {
  // 1) Fetch data
  const dishesReq = useFetch(getDishes);
  const categoriesReq = useFetch(getCategories);
  const dealsReq = useFetch(getDeals);

  const { addItem } = useCart();
  usePageTitle("Menu");

  // Tell the cart that this item is a dish
  function addToCart(dish, quantity = 1) {
    addItem({ ...dish, type: "dish" }, quantity);
  }

  // 2) Filter state (only these are state)
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState("any");
  const [dealsOnly, setDealsOnly] = useState(false);

  // The dish whose popup is open (null = no popup)
  const [selectedDish, setSelectedDish] = useState(null);

  const loading =
    dishesReq.loading || categoriesReq.loading || dealsReq.loading;
  const error = dishesReq.error || categoriesReq.error || dealsReq.error;

  // Try again button: load all three again
  function handleRetry() {
    dishesReq.refetch();
    categoriesReq.refetch();
    dealsReq.refetch();
  }

  // Card click opens the popup
  function handleSelect(dish) {
    setSelectedDish(dish);
  }

  // Add from the popup, then close it
  function handleModalAdd(dish, quantity) {
    addToCart(dish, quantity);
    setSelectedDish(null);
  }

  if (loading) return <Loader />;

  if (error) {
    return (
      <ErrorMessage
        message="Oops! Our kitchen had a little problem loading the menu. Please try again."
        onRetry={handleRetry}
      />
    );
  }

  const dishes = dishesReq.data || [];
  const categories = categoriesReq.data || [];
  const deals = dealsReq.data || [];

  // 3) Calculated variables (NOT state)
  // All dish ids that are part of any deal
  const dealDishIds = deals.flatMap((deal) => deal.dish_ids || []);

  const visibleDishes = dishes.filter((dish) => {
    const matchesCategory =
      activeCategory === "all" || dish.category_id === activeCategory;

    const matchesSearch = dish.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesVeg = !vegOnly || dish.is_vegetarian;

    const matchesPrice = maxPrice === "any" || dish.price < Number(maxPrice);

    const matchesDeals = !dealsOnly || dealDishIds.includes(dish.id);

    return (
      matchesCategory &&
      matchesSearch &&
      matchesVeg &&
      matchesPrice &&
      matchesDeals
    );
  });

  return (
    <main className="menu-page">
      <h1 className="menu-page-title">Our Menu</h1>

      <PreorderNotice />

      <SearchBar value={search} onChange={setSearch} />

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onChange={setActiveCategory}
      />

      <FilterBar
        vegOnly={vegOnly}
        maxPrice={maxPrice}
        dealsOnly={dealsOnly}
        onVegChange={setVegOnly}
        onPriceChange={setMaxPrice}
        onDealsChange={setDealsOnly}
      />

      {visibleDishes.length === 0 ? (
        <p className="menu-page-empty">
          <FaRegFrown className="menu-page-empty-icon" />
          No dishes match your search. Try changing the filters!
        </p>
      ) : (
        <div className="menu-grid">
          {visibleDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onSelect={handleSelect}
              onAdd={addToCart}
            />
          ))}
        </div>
      )}
      {selectedDish && (
        <DishModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAdd={handleModalAdd}
        />
      )}
    </main>
  );
}

export default MenuPage;
