const CITIES = ['San Francisco', 'New York', 'Tokyo'];

export default function QuickCityTabs({ selectedCity, onSelectCity }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
      {CITIES.map((city) => {
        const isActive = selectedCity === city;
        return (
          <button
            key={city}
            onClick={() => onSelectCity(city)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 shadow-sm hover:shadow-md ${
              isActive
                ? 'bg-blue-600 text-white shadow-blue-500/25 shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-slate-200/60 dark:border-slate-700/60'
            }`}
          >
            {city}
          </button>
        );
      })}
    </div>
  );
}