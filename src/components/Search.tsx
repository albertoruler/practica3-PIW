import React from 'react';
import '../styles/Search.css';

interface SearchProps {
  onSearchChange: (query: string) => void;
}

export const Search: React.FC<SearchProps> = ({ onSearchChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Buscar productos..."
        onChange={handleChange}
      />
    </div>
  );
};
