import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiMapPin, FiSun, FiMoon } from 'react-icons/fi';

export default function SearchBar({ searchQuery, setSearchQuery, onSelectCity, darkMode, setDarkMode }) {
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 2) {
      return;
    }

    let active = true;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=5`
        );
        const data = await res.json();
        if (active) {
          setSuggestions(data.results || []);
          if (data.results && data.results.length > 0) {
            setIsOpen(true);
          }
        }
      } catch (err) {
        console.error('Geocoding error:', err);
      }
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setIsOpen(false);
      if (suggestions.length > 0) {
        onSelectCity(suggestions[0].name);
      } else if (searchQuery.trim()) {
        onSelectCity(searchQuery.trim());
      }
    }
  };

  return (
    <div className="relative flex items-center gap-3" ref={containerRef}>
      <div className="relative flex-1">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          placeholder="Search for a city..."
          className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
        />

        {isOpen && suggestions.length > 0 && (
          <ul className="absolute z-50 left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden">
            {suggestions.map((item) => (
              <li
                key={`${item.id}-${item.latitude}`}
                onClick={() => {
                  onSelectCity(item.name);
                  setSuggestions([]);
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700/60 cursor-pointer text-sm"
              >
                <FiMapPin className="text-indigo-500 shrink-0" />
                <span>
                  <strong className="font-medium text-slate-800 dark:text-slate-100">{item.name}</strong>,{' '}
                  <span className="text-slate-500 text-xs">{item.country}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:scale-105 transition-all shadow-sm"
        aria-label="Toggle theme"
      >
        {darkMode ? <FiSun className="w-5 h-5 text-amber-400" /> : <FiMoon className="w-5 h-5 text-indigo-500" />}
      </button>
    </div>
  );
}