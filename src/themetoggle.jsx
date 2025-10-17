import React, { useState, useEffect } from "react";

const DarkLightToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <button
      onClick={toggleTheme}
      aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        fontSize: "24px",
        padding: "10px 16px",
        cursor: "pointer",
        backgroundColor: "transparent",
        border: "none",
        color: darkMode ? "#f5dd4b" : "#555",
        userSelect: "none",
        transition: "color 0.3s ease",
         
      }}
    >
      {darkMode ? "🌙" : "☀️"}
    </button>
  );
};

export default DarkLightToggle;
