import React, { useState, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onLocationClick }) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Debounce
    const handler = setTimeout(() => {
      if (searchTerm.trim()) {
        onSearch(searchTerm);
      }
    }, 800); // 800ms kuting

    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const handleManualSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="search-bar-container animate-fade">
      <form onSubmit={handleManualSearch} className="search-input-wrapper glass">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Shaharni qidiring..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="button" className="location-btn" onClick={onLocationClick} title="Joylashuvim">
          <MapPin size={22} />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
