import { FiSearch, FiMapPin } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

export default function SearchBar({ searchQuery, setSearchQuery, onSearch, darkMode, setDarkMode }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 w-full mb-6">
      <form onSubmit={handleSubmit} className="relative flex-1">
        <div className="relative flex items-center w-full group transition-all duration-300 hover:scale-[1.01]">
          <FiSearch className="absolute left-4 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a city..."
            className="w-full pl-12 pr-12 py-3 bg-white/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 placeholder-slate-400 font-medium rounded-2xl shadow-md group-hover:shadow-lg focus-within:shadow-xl border border-slate-200/80 dark:border-slate-700/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all duration-300"
          />

          <button
            type="button"
            className="absolute right-3 p-1.5 rounded-xl text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-700/60 hover:scale-110 active:scale-95 transition-all duration-200"
            title="Use current location"
          >
            <FiMapPin className="w-5 h-5" />
          </button>
        </div>
      </form>

      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}