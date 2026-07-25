import { WiDayCloudy } from 'react-icons/wi';
import { FiDroplet, FiWind, FiEye, FiCompass } from 'react-icons/fi';

export default function CurrentWeatherCard({ city = 'San Francisco, CA' }) {
  const metrics = [
    { label: 'Humidity', value: '65%', icon: FiDroplet },
    { label: 'Wind', value: '12 km/h', icon: FiWind },
    { label: 'Visibility', value: '10 km', icon: FiEye },
    { label: 'Pressure', value: '1013 mb', icon: FiCompass },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-800 text-white p-6 md:p-8 shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 border border-slate-700/50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Left Side: Temperature & Condition */}
        <div className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold tracking-wide text-slate-200">
            {city}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-6xl md:text-7xl font-bold tracking-tight">18°</span>
            <WiDayCloudy className="w-16 h-16 text-amber-300 animate-pulse" />
          </div>
          <div>
            <p className="text-lg font-medium text-slate-200">Partly Cloudy</p>
            <p className="text-xs text-slate-400">Feels like 16°</p>
          </div>
        </div>

        {/* Right Side: Quick Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-700/50 border border-slate-600/40 backdrop-blur-sm hover:scale-105 hover:bg-slate-700/80 transition-all duration-200"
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