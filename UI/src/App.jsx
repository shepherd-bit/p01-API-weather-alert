import { useState } from 'react';
import SearchBar from './components/SearchBar';
import QuickCityTabs from './components/QuickCityTabs';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastSection from './components/ForecastSection';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('San Francisco');

  const handleSearch = (city) => {
    setSelectedCity(city);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <header className="mb-2">
            <h1 className="text-2xl font-bold tracking-tight">Weather Forecast</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Stay updated with real-time weather information</p>
          </header>

          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearch={handleSearch}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <QuickCityTabs
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
          />

          <CurrentWeatherCard city={selectedCity} />

          <ForecastSection />
        </div>
      </div>
    </div>
  );
}