import React from "react";
import { Search } from "lucide-react";
import "./SearchBar.css";

const SearchBar = ({ value = "", onChange }) => {
  return (
    <div className="sb-wrap">
      <Search className="sb-icon" />
      <input
        className="sb-input"
        type="text"
        placeholder="Search products by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
