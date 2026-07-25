import { useState, useEffect } from 'react';
import { WiDayCloudy } from 'react-icons/wi';
import { FiDroplet, FiWind, FiEye, FiCompass } from 'react-icons/fi';

export default function CurrentWeatherCard({ city = 'Nairobi' }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function fetchCityWeather() {
      setLoading(true);
      try {
        // 1. Get Lat/Long for selected city
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
          if (active) setLoading(false);
          return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2. Fetch live metrics from Open-Meteo
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,wind_speed_10m,weather_code`
        );
        const weatherData = await weatherRes.json();

        if (active) {
          setWeather({
            city: `${name}, ${country}`,
            temp: Math.round(weatherData.current.temperature_2m),
            feelsLike: Math.round(weatherData.current.apparent_temperature),
            humidity: `${weatherData.current.relative_humidity_2m}%`,
            wind: `${Math.round(weatherData.current.wind_speed_10m)} km/h`,
            pressure: `${Math.round(weatherData.current.surface_pressure)} mb`,
            visibility: '10 km',
            code: weatherData.current.weather_code,
          });
        }
      } catch (err) {
        console.error('Failed to fetch weather:', err);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchCityWeather();

    return () => {
      active = false;
    };
  }, [city]);

  if (loading) {
    return (
      <div className="rounded-3xl bg-slate-800 text-white p-8 animate-pulse flex items-center justify-center min-h-[220px]">
        <p className="text-slate-400 font-medium">Fetching real-time weather for {city}...</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="rounded-3xl bg-slate-800 text-white p-8 flex items-center justify-center min-h-[220px]">
        <p className="text-slate-400 font-medium">Could not load weather for "{city}".</p>
      </div>
    );
  }

  const metrics = [
    { label: 'Humidity', value: weather.humidity, icon: FiDroplet },
    { label: 'Wind', value: weather.wind, icon: FiWind },
    { label: 'Visibility', value: weather.visibility, icon: FiEye },
    { label: 'Pressure', value: weather.pressure, icon: FiCompass },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-800 text-white p-6 md:p-8 shadow-xl border border-slate-700/50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Left Side: Live Temperature & City */}
        <div className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold tracking-wide text-slate-200">
            {weather.city}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-6xl md:text-7xl font-bold tracking-tight">{weather.temp}°</span>
            <WiDayCloudy className="w-16 h-16 text-amber-300 animate-pulse" />
          </div>
          <div>
            <p className="text-lg font-medium text-slate-200">Live Weather</p>
            <p className="text-xs text-slate-400">Feels like {weather.feelsLike}°</p>
          </div>
        </div>

        {/* Right Side: Dynamic Weather Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-700/50 border border-slate-600/40 backdrop-blur-sm hover:bg-slate-700/80 transition-all duration-200"
              >
                <Icon className="w-6 h-6 text-indigo-300 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                  <p className="text-sm font-semibold text-slate-100">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}