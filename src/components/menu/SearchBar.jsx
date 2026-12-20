import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar-wrap">
      <FaSearch className="search-bar-icon" />
      <input
        type="search"
        className="search-bar"
        placeholder="Search dishes by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
