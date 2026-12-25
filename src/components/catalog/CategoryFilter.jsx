import React from "react";

function CategoryFilter({ categories = [], activeCategory = "all", onSelect }) {
  return (
    <div className="catalog-filters" role="tablist" aria-label="Категории">
      {categories.map((cat) => {
        const active = String(activeCategory) === String(cat.id);
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-testid={"category-filter-" + cat.id}
            className={active ? "catalog-filter-btn active" : "catalog-filter-btn"}
            onClick={() => onSelect && onSelect(cat.id)}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;