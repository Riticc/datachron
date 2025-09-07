import React from 'react';

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="searchbar">
      <input
        placeholder="Search by title or author..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button onClick={() => setQuery('')}>Clear</button>
    </div>
  );
}