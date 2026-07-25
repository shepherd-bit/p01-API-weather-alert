import { BsSunFill, BsMoonStarsFill } from 'react-icons/bs';

export default function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-amber-400 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border border-slate-200/60 dark:border-slate-700/60 cursor-pointer flex items-center justify-center"
      title="Toggle Theme"
    >
      {darkMode ? (
        <BsSunFill className="w-5 h-5 text-amber-400 animate-spin-slow" />
      ) : (
        <BsMoonStarsFill className="w-5 h-5 text-indigo-600" />
      )}
    </button>
  );
}