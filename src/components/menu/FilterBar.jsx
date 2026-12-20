import { FaLeaf, FaTag } from "react-icons/fa";
import "./FilterBar.css";

// All values live in MenuPage. This component only shows them.
function FilterBar({
  vegOnly,
  maxPrice,
  dealsOnly,
  onVegChange,
  onPriceChange,
  onDealsChange,
}) {
  return (
    <div className="filter-bar">
      <label className="filter-item">
        <input
          type="checkbox"
          checked={vegOnly}
          onChange={(e) => onVegChange(e.target.checked)}
        />
        <FaLeaf className="filter-icon" /> Vegetarian
      </label>

      <label className="filter-item">
        <input
          type="checkbox"
          checked={dealsOnly}
          onChange={(e) => onDealsChange(e.target.checked)}
        />
        <FaTag className="filter-icon" /> Deals only
      </label>

      <select
        className="filter-select"
        value={maxPrice}
        onChange={(e) => onPriceChange(e.target.value)}
      >
        <option value="any">Price: Any</option>
        <option value="500">Under 500</option>
        <option value="1000">Under 1000</option>
        <option value="1500">Under 1500</option>
      </select>
    </div>
  );
}

export default FilterBar;
