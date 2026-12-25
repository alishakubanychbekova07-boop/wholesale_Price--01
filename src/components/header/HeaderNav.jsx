import React from "react";

export default function HeaderNav({
  items = [],
  activeIndex = 0,
  onSelect,
}) {
  return (
    <nav className="nav-menu">
      {items.map((label, index) => (
        <button
          key={label}
          type="button"
          className={activeIndex === index ? "nav-btn active" : "nav-btn"}
          onClick={() => onSelect && onSelect(index)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}