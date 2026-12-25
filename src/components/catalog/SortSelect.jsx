import React from "react";

function SortSelect({ label, value, options, onChange }) {
  return (
    <label className="catalog-sort">
      {label && <span className="catalog-sort-label">{label}</span>}
      <select
        className="catalog-sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SortSelect;