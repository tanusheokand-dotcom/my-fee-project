import { memo } from "react";

function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="chips" role="group" aria-label="Filter by category">
      {["All", ...categories].map((c) => (
        <button
          type="button"
          key={c}
          className={`chip ${active === c ? "active" : ""}`}
          onClick={() => onChange(c)}
          aria-pressed={active === c}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

export default memo(CategoryFilter);