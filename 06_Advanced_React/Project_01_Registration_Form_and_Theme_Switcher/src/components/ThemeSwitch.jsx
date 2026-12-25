import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <label className="theme-switch">
      <input
        type="checkbox"
        checked={!isLight}
        onChange={toggleTheme}
        aria-label="Toggle dark theme"
      />
      <span className="switch-track" aria-hidden="true">
        <span className="switch-thumb" />
      </span>
      <span className="switch-text">{isLight ? 'Light Mode' : 'Dark Mode'}</span>
    </label>
  );
}
