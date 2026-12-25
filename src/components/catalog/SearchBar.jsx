import React from "react";
import { SearchIcon } from "../ui/UiIcons";

function SearchBar({
  value = "",
  onChange,
  onSubmit,
  placeholder = "Поиск товаров...",
  label = "Поиск товаров",
}) {
  return (
    <form
      className="catalog-search-box"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSubmit) onSubmit(value);
      }}
    >
      <label className="sr-only" htmlFor="catalog-search-input">
        {label}
      </label>
      <span className="search-icon" aria-hidden="true">
        <SearchIcon />
      </span>
      <input
        id="catalog-search-input"
        type="search"
        className="catalog-search"
        value={value}
        placeholder={placeholder}
        aria-label={label}
        data-testid="search-input"
        onChange={(e) => onChange && onChange(e.target.value)}
      />
    </form>
  );
}

export default SearchBar;