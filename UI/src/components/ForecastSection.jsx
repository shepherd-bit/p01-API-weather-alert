import { useState } from 'react';
import { WiDayCloudy, WiDaySunny, WiCloud, WiRain } from 'react-icons/wi';

const FORECAST_DAYS = [
  { day: 'Today', condition: 'Partly Cloudy', icon: WiDayCloudy, pop: '10%', low: '14°', high: '21°' },
  { day: 'Mon', condition: 'Sunny', icon: WiDaySunny, pop: '5%', low: '15°', high: '22°' },
  { day: 'Tue', condition: 'Cloudy', icon: WiCloud, pop: '20%', low: '14°', high: '20°' },
  { day: 'Wed', condition: 'Rainy', icon: WiRain, pop: '70%', low: '13°', high: '19°' },
  { day: 'Thu', condition: 'Rainy', icon: WiRain, pop: '65%', low: '12°', high: '18°' },
  { day: 'Fri', condition: 'Partly Cloudy', icon: WiDayCloudy, pop: '15%', low: '14°', high: '20°' },
  { day: 'Sat', condition: 'Sunny', icon: WiDaySunny, pop: '5%', low: '15°', high: '22°' },
];

export default function ForecastSection() {
  const [activeTab, setActiveTab] = useState('Forecast');

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 shadow-lg border border-slate-200/60 dark:border-slate-700/60 transition-all duration-300">
      {/* Top Tab Bar */}
      <div className="flex justify-center bg-slate-100 dark:bg-slate-700/50 p-1.5 rounded-2xl mb-6 max-w-md mx-auto">
        {['Forecast', 'Hourly', 'Chart'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
              activeTab === tab
                ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-md scale-100'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:scale-105'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content View */}
      {activeTab === 'Forecast' && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
            7-Day Forecast
          </h3>
          {FORECAST_DAYS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.day}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:scale-[1.01] hover:shadow-sm transition-all duration-200 border border-transparent hover:border-slate-200/60 dark:hover:border-slate-600/40"
              >
                {/* Day & Condition */}
                <div className="flex items-center gap-4 w-40">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 w-12">
                    {item.day}
                  </span>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-300">
                    <Icon className="w-6 h-6 text-indigo-500 shrink-0" />
                    <span className="text-xs font-medium hidden sm:inline">{item.condition}</span>
                  </div>
                </div>

                {/* Precp Probability */}
                <span className="text-xs font-medium text-sky-500 w-12 text-right">
                  💧 {item.pop}
                </span>

                {/* Temp Range & Visual Bar */}
                <div className="flex items-center gap-3 w-44">
                  <span className="text-xs text-slate-400 font-medium w-8 text-right">{item.low}</span>
                  <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-sky-400 to-amber-400 rounded-full w-3/4 mx-auto" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 w-8">{item.high}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'Hourly' && (
        <div className="py-8 text-center text-xs text-slate-400">
          Hourly forecast data will render here.
        </div>
      )}

      {activeTab === 'Chart' && (
        <div className="py-8 text-center text-xs text-slate-400">
          Temperature chart visualizer will render here.
        </div>
      )}
    </div>
  );
}