
// components/SearchBar.jsx
import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!query.trim().startsWith("$")) {
      setError("Path must start with '$' (e.g., $.user.address)");
      return;
    }
    onSearch(query);
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 mb-6">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setError("");
          setQuery(e.target.value);
        }}
        placeholder="Search path (e.g., $.user.address.city)"
        className="flex-1 p-3 border rounded-lg focus:outline-none"
      />
      {error && <span className="text-red-500 text-sm">{error}</span>}
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Search
      </button>
    </form>
  );
}
