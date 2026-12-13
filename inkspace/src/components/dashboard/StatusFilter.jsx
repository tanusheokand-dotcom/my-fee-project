import { memo } from "react";

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
];

/**
 * Reusable status filter chip group for the Dashboard.
 */
function StatusFilter({ active, onChange, filters = STATUS_FILTERS }) {
  return (
    <div className="chips" role="group" aria-label="Filter by status">
      {filters.map((f) => (
        <button
          key={f.value}
          type="button"
          className={`chip ${active === f.value ? "active" : ""}`}
          onClick={() => onChange(f.value)}
          aria-pressed={active === f.value}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default memo(StatusFilter);
