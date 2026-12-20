import "./CategoryTabs.css";

// Shows "All" + one tab for each category
function CategoryTabs({ categories, activeCategory, onChange }) {
  return (
    <div className="category-tabs">
      <button
        className={`category-tab ${activeCategory === "all" ? "active" : ""}`}
        onClick={() => onChange("all")}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`category-tab ${activeCategory === cat.id ? "active" : ""}`}
          onClick={() => onChange(cat.id)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
