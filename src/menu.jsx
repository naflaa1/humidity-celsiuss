import React, { useState } from "react";

const MenuWithHeading = ({ title = "HUMIDITY CELSIUS" }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <div className="container">
      <button
        onClick={toggleMenu}
        aria-label="Toggle menu"
        className={`menu-button ${menuOpen ? "open" : ""}`}
      >
        <div className="bar bar1" />
        <div className="bar bar2" />
        <div className="bar bar3" />
      </button>

      <h1 className="heading">{title}</h1>

      {menuOpen && (
        <div className="menu-items">
          <a href="#home">Home</a>
          <a href="#calculator">Calculator</a>
          <a href="#about">About</a>
        </div>
      )}
    </div>
  );
};

export default MenuWithHeading;
