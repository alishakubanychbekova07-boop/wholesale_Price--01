import React from "react";

export default function HeaderSearch({
  value,
  placeholder,
  onChange,
  onSubmit,
  onClear,
}) {
  return (
    <form className="search-box" onSubmit={onSubmit}>
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        className="search-input"
        name="search"
        data-testid="search-input"
        aria-label={placeholder || "Поиск товаров"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={onClear}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </form>
  );
}