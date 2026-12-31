import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import useTheme from "../hooks/useTheme";

const ThemeToggle = () => {
  const [theme, toggleTheme] = useTheme();
  const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="p-2 hover:text-broadcast-crimson transition-colors duration-300"
    >
      {theme === "dark" ? <FaSun size={16} /> : <FaMoon size={16} />}
    </button>
  );
};

export default ThemeToggle;
