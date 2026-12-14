import { MoonIcon, SunIcon } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";

function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button type="button" onClick={toggleTheme} className={className} aria-label={label} title={label}>
      {isDark ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
    </button>
  );
}

export default ThemeToggle;
