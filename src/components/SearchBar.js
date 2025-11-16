import React from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ city, setCity, onSearch, loading }) {
  return (
    <div className="search-row">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city e.g. Mumbai"
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button className="btn primary" onClick={onSearch} disabled={loading}>
        <FaSearch /> {loading ? "Searching..." : "Search"}
      </button>
    </div>
  );
}
